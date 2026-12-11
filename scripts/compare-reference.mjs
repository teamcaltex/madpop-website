import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const [sourcePath, target = "http://localhost:3000"] = process.argv.slice(2);
if (!sourcePath) throw new Error("Usage: npm run compare:reference -- /path/to/MADPOP_Chrome_Preview.html [website-url]");
const reference = await readFile(resolve(sourcePath));
const server = createServer((_, response) => { response.setHeader("Content-Type", "text/html; charset=utf-8"); response.end(reference); });
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const referenceURL = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || "chrome" });
const context = await browser.newContext({ reducedMotion: "reduce" });
const output = resolve("test-results/visual-comparison");
await mkdir(output, { recursive: true });
const results = [];

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(async (image) => {
      if (!image.getClientRects().length) return;
      image.loading = "eager";
      await image.decode();
    }));
  });
  await page.mouse.move(0, 0);
  // Compare the finished design independently of animation clock and scroll timing.
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;caret-color:transparent!important}#intro{display:none!important}.rv{opacity:1!important;translate:none!important}.sp .wd>span{transform:none!important}" });
  await page.waitForFunction(() => {
    const tabs = document.querySelector(".dt"), active = tabs?.querySelector("button.on");
    if (!tabs?.checkVisibility() || !active) return true;
    const left = Math.max(0, Math.min(active.offsetLeft - 24, tabs.scrollWidth - tabs.clientWidth));
    return Math.abs(tabs.scrollLeft - left) < 1;
  });
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    // CSS !important animation rules can defeat a universal animation reset.
    // Freeze actual animation clocks at a shared pose, including delayed entrances.
    document.getAnimations().forEach((animation) => {
      const timing = animation.effect.getComputedTiming();
      animation.pause();
      animation.currentTime = timing.iterations === Infinity ? timing.delay : timing.endTime;
    });
    document.querySelectorAll("svg").forEach((svg) => { svg.pauseAnimations(); svg.setCurrentTime(0); });
  });
}
async function contentGeometry(page) {
  return page.evaluate(() => {
    const selectors = [
      "header", "header .logo", "header .logo img", "header>.pill", "header .bt",
      "img", ".mgrid", ".mc", ".g3", ".itg", ".ph2",
      ".hero .tags", ".hero .stage", ".hero h1", ".hero .pop", ".hero .bl", ".hero .bm", ".hero .br", ".hero .trust",
      ":is(section, .dpg) .w", "section:not(.dpg) h2", ":is(section, .dpg) h3", ":is(section, .dpg) .lead", ".card", ".card img", ".it", ".it img",
      ".sig-ph", ".sig-ph img", ".sig-tx", ".fdr-card", ".fdr-visual", ".fdr-visual img",
      ".loc", ".rvw", ".rc", "details", ".dtop", ".dtop :is(h1,h2)", ".dt", ".dt button",
      ".pn:not([hidden])", ".pc-ph", ".pc-ph img", ".pc-body", ".pc-btn", ".ftimg", ".ftimg img", ".ftg", ".sf", ".sdesc",
      "footer .w", "footer .g", "footer .logo", "footer .logo img", ".mbar", ".mbar .pill",
    ];
    return Object.fromEntries(selectors.map((selector) => [selector,
      [...document.querySelectorAll(selector)].filter((element) => element.checkVisibility()).map((element) => {
        const rect = element.getBoundingClientRect();
        return [rect.x, rect.y + scrollY, rect.width, rect.height].map((value) => Math.round(value * 100) / 100);
      }),
    ]));
  });
}
function compareContent(original, converted) {
  return Object.keys(original).flatMap((selector) => {
    const first = original[selector], second = converted[selector];
    if (first.length !== second.length) return [{ selector, referenceCount: first.length, convertedCount: second.length }];
    return first.flatMap((bounds, index) => {
      const delta = Math.max(...bounds.map((value, axis) => Math.abs(value - second[index][axis])));
      return delta > 0.25 ? [{ selector, index, reference: bounds, converted: second[index], maxDelta: Number(delta.toFixed(2)) }] : [];
    });
  });
}
async function geometry(page, menu) {
  return page.evaluate((menu) => [...document.querySelectorAll(menu ? "#detailspg .dtop,#detailspg .dt,#detailspg .pn:not([hidden]),footer" : "main,section,footer")].filter((element) => element.getBoundingClientRect().height).map((element) => {
    const bounds = element.getBoundingClientRect();
    return { id: element.id || element.className || element.tagName, top: Math.round((bounds.top + scrollY) * 100) / 100, height: Math.round(bounds.height * 100) / 100 };
  }), menu);
}
try {
  for (const [width, height] of [[1440, 1000], [1024, 900], [821, 900], [820, 1180], [786, 775], [478, 900], [390, 844], [320, 740]].filter(([width]) => !process.env.MADPOP_COMPARE_WIDTH || width === Number(process.env.MADPOP_COMPARE_WIDTH))) {
    for (const category of [null, "popcorn", "sweet-corn", "soft-serve", "desserts"].filter((category) => !process.env.MADPOP_COMPARE_PAGE || (category || "home") === process.env.MADPOP_COMPARE_PAGE)) {
      const pages = await Promise.all([context.newPage(), context.newPage()]);
      await Promise.all(pages.map((page) => page.setViewportSize({ width, height })));
      const [original, converted] = pages;
      await Promise.all([original.goto(referenceURL), converted.goto(`${target}${category ? `/menu#${category}` : "/"}`)]);
      if (category) {
        await original.evaluate(() => { location.hash = "#details"; });
        await original.locator('.dt button').nth(["popcorn", "sweet-corn", "soft-serve", "desserts"].indexOf(category)).click();
        await converted.waitForFunction((category) => document.querySelector(`[role=tab][aria-selected=true]`)?.getAttribute("aria-controls") === ({popcorn:"product","sweet-corn":"corn","soft-serve":"sc",desserts:"hc"})[category], category);
      }
      await Promise.all(pages.map(settle));
      const label = `${width}-${category || "home"}`;
      const [referenceGeometry, convertedGeometry] = await Promise.all(pages.map((page) => geometry(page, Boolean(category))));
      const [referenceContent, convertedContent] = await Promise.all(pages.map(contentGeometry));
      const contentDifferences = compareContent(referenceContent, convertedContent);
      const buffers = await Promise.all(pages.map((page, index) => page.screenshot({ ...(process.env.MADPOP_SAVE_SCREENSHOTS ? { path: `${output}/${label}-${index ? "next" : "original"}.png` } : {}), fullPage: true })));
      const decoded = await Promise.all(buffers.map((buffer) => sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true })));
      let difference = null;
      if (decoded[0].info.width === decoded[1].info.width && decoded[0].info.height === decoded[1].info.height) {
        let absolute = 0, changed = 0;
        const first = decoded[0].data, second = decoded[1].data;
        for (let index = 0; index < first.length; index += 4) {
          const delta = Math.max(...[0, 1, 2].map((offset) => Math.abs(first[index + offset] - second[index + offset])));
          absolute += delta; if (delta > 32) changed++;
        }
        difference = { meanChannelDelta: Number((absolute / (first.length / 4)).toFixed(3)), pixelsOver32Percent: Number((changed / (first.length / 4) * 100).toFixed(3)) };
      }
      const result = { viewport: width, page: category || "home", referenceGeometry, convertedGeometry, geometryMatches: JSON.stringify(referenceGeometry.map(({top,height}) => ({top,height}))) === JSON.stringify(convertedGeometry.map(({top,height}) => ({top,height}))), checkedElements: Object.values(referenceContent).reduce((count, elements) => count + elements.length, 0), contentDifferences, difference };
      results.push(result);
      await writeFile(`${output}/report.json`, JSON.stringify(results, null, 2));
      console.log(`${label}: layout ${result.geometryMatches ? "matches" : "differs"}; ${contentDifferences.length} content alignment differences / ${result.checkedElements} elements; ${difference ? `${difference.pixelsOver32Percent}% pixels differ by >32/255` : "different page dimensions"}`);
      await Promise.all(pages.map((page) => page.close()));
    }
  }
  await writeFile(`${output}/report.json`, JSON.stringify(results, null, 2));
  console.log(`Comparison report and optional screenshots: ${output}`);
  if (results.some((result) => !result.geometryMatches || result.contentDifferences.length)) process.exitCode = 1;
} finally { await browser.close(); await new Promise((done) => server.close(done)); }

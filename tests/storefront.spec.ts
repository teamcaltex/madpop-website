import { test, expect, type Page } from "@playwright/test";

async function ready(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("body")).toHaveClass(/ready/);
}

test("mobile hero clears desktop parallax and keeps its caption below the artwork", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await ready(page);
  await page.evaluate(() => window.scrollTo(0, 3000));
  await page.mouse.move(700, 900);
  const popcorn = page.locator(".hero .pop");
  await expect.poll(() => popcorn.evaluate((element) =>
    parseFloat((element as HTMLElement).style.getPropertyValue("--py")),
  )).toBeGreaterThan(100);

  for (const width of [820, 786, 478, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.mouse.move(width / 2, 800);
    await expect(popcorn).toHaveCSS("translate", "none");
    await expect.poll(() => popcorn.evaluate((element) =>
      (element as HTMLElement).style.getPropertyValue("--py"),
    )).toBe("");
    // Sample entrance and breathing extremes without relying on wall-clock timing.
    for (const time of [0, 1450, 2110, 2550, 5300, 8050]) {
      const gap = await popcorn.evaluate((element, time) => {
        element.getAnimations().forEach((animation) => {
          animation.pause();
          animation.currentTime = time;
        });
        const caption = document.querySelector(".hero .bl")!;
        caption.getAnimations().forEach((animation) => animation.finish());
        return caption.getBoundingClientRect().top - element.getBoundingClientRect().bottom;
      }, time);
      expect(gap, `caption clearance at ${width}px / ${time}ms`).toBeGreaterThan(0);
    }
  }
});

test("homepage delivers the original content and functioning local artwork", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await ready(page);
  await expect(page).toHaveTitle(/MADPOP Kozhikode/);
  await expect(page.locator("h1")).toContainText("MADPOP");
  await expect(
    page.getByRole("heading", { name: "Gourmet popcorn. Made mad." }),
  ).toBeVisible();
  await expect(page.locator(".hero .pop")).toHaveAttribute(
    "src",
    /^\/images\/.+\.webp$/,
  );
  await page
    .locator(".hero .pop")
    .evaluate((image: HTMLImageElement) => image.decode());
  const schema = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(JSON.parse(schema!)[0]["@type"]).toBe("FoodEstablishment");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
});

test("all four product cards open the menu at the top, including cached visits", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await ready(page);
  for (const [slug, label, panel] of [
    ["popcorn", "Popcorn", "product"],
    ["sweet-corn", "Sweet Corn", "corn"],
    ["soft-serve", "Soft Serve", "sc"],
    ["desserts", "Desserts & Hot Chocolate", "hc"],
  ]) {
    const card = page.locator(`#items a.card[href="/menu#${slug}"]`);
    await card.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(500);
    await card.click();
    await expect(page).toHaveURL(new RegExp(`/menu#${slug}$`));
    await expect(
      page.getByRole("tab", { name: label, exact: true }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(`#${panel}:visible`)).toBeVisible();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(page.locator(".dtop:visible")).toBeInViewport();
    await page.locator(".madpop-site:visible footer").scrollIntoViewIfNeeded();
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator(".hero:visible")).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("every category shows its products, cutouts and enquiry links", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/menu");
  await ready(page);
  for (const [label, id, count] of [
    ["Popcorn", "product", 17],
    ["Sweet Corn", "corn", 10],
    ["Desserts & Hot Chocolate", "hc", 9],
  ] as const) {
    await page.getByRole("tab", { name: label, exact: true }).click();
    const panel = page.locator(`#${id}`);
    await expect(panel).toBeVisible();
    await expect(panel.locator(".card.pc")).toHaveCount(count);
    const image = panel.locator("img").first();
    await image.evaluate((element: HTMLImageElement) => element.decode());
    expect(
      await image.evaluate((element) => getComputedStyle(element).maskImage),
    ).toContain("cutout-mask");
    await expect(panel.locator("a.pc-btn").first()).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\/919995404043\?text=/,
    );
    await expect(panel.locator("a.pc-btn").first()).toHaveAttribute(
      "target",
      "_blank",
    );
  }
  await page.getByRole("tab", { name: "Soft Serve", exact: true }).click();
  await page.getByRole("button", { name: "Chocolate", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Chocolate", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".si.on")).toHaveAttribute(
    "alt",
    "Chocolate soft serve",
  );
  await expect(page.locator(".sdesc")).toContainText(
    "Rich chocolate soft serve",
  );
  await page.getByRole("button", { name: "Mix", exact: true }).click();
  await expect(page.locator(".si.on")).toHaveAttribute("alt", "Soft serve mix");
  expect(errors).toEqual([]);
});

test("direct category links, keyboard tabs and legacy links work", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/menu#soft-serve");
  await ready(page);
  await expect(page.locator("#sc")).toBeVisible();
  const tab = page.getByRole("tab", { name: "Soft Serve", exact: true });
  await tab.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#corn")).toBeVisible();
  await expect(page).toHaveURL(/#sweet-corn$/);
  await page.reload();
  await expect(page.locator("#corn")).toBeVisible();
  await page.goto("/#details");
  await expect(page).toHaveURL(/\/menu#popcorn$/);
});

test("FAQs and same-page links work with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await ready(page);
  // Desktop nav is intentionally replaced by the menu button on small screens.
  if (await page.locator(".bt").isVisible()) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator('header nav a[href="/#items"]').click();
  } else {
    await page.locator('header nav a[href="/#items"]').click();
  }
  await expect(page.locator("#items")).toBeInViewport();
  const question = page.locator("details").filter({
    has: page.locator("summary", { hasText: "Can I order ahead?" }),
  });
  await question.locator("summary").click();
  await expect(question).toHaveAttribute("open", "");
  await expect(question.locator("p")).toBeVisible();
  await expect(page.locator("#signature")).not.toHaveClass(/sig-scroll/);
  // Keep the individual translate reset through production CSS optimization.
  await expect(page.locator(".bday .tk-img")).toHaveCSS("translate", "none");
  await expect(page.locator(".bday .tk-img")).toHaveCSS("opacity", "1");
});

test("mobile navigation opens, closes, and releases scroll", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Mobile menu only");
  await page.goto("/");
  await ready(page);
  const open = page.getByRole("button", { name: "Open menu" });
  await open.click();
  await expect(page.locator("body")).toHaveClass(/menu-open/);
  await expect(
    page.getByRole("button", { name: "Close menu" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.locator("body")).not.toHaveClass(/menu-open/);
  await open.click();
  await page.locator('header nav a[href="/menu#popcorn"]').click();
  await expect(page).toHaveURL(/\/menu#popcorn$/);
  await expect(page.locator("body")).not.toHaveClass(/menu-open/);
  await expect(page.locator(".mbar:visible")).toBeVisible();
});

test("signature scroll changes slides and reviews respond to navigation", async ({
  page,
}) => {
  await page.goto("/");
  await ready(page);
  await expect(page.locator("#signature")).toHaveClass(/sig-scroll/);
  await page.evaluate(() => {
    const section = document.querySelector<HTMLElement>("#signature")!,
      run = section.querySelector<HTMLElement>(".sig-run")!,
      pin = section.querySelector<HTMLElement>(".sig-pin")!;
    const top = parseFloat(
      getComputedStyle(section).getPropertyValue("--sig-top"),
    );
    window.scrollTo(
      0,
      scrollY +
        run.getBoundingClientRect().top -
        top +
        run.offsetHeight -
        pin.offsetHeight,
    );
  });
  await expect(page.locator("#signature")).toHaveAttribute(
    "data-sig-step",
    "2",
  );
  await page.locator("#reviews").scrollIntoViewIfNeeded();
  await page
    .getByRole("button", { name: "Review by Hamna Ummu", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Review by Hamna Ummu", exact: true }),
  ).toHaveAttribute("aria-current", "true");
  // Route changes must not leave duplicate listeners/observers or stale mobile locks.
  await page.goto("/menu#popcorn");
  await page.goto("/");
  await ready(page);
  await expect(page.locator(".hero")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

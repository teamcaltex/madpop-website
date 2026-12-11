import { test, expect } from "@playwright/test";

test("pages expose their own sharing text and consistent business identity", async ({
  page,
  request,
}) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toMatch(/User-agent: \*\s+Allow: \//);

  let businessId: string | undefined;
  for (const route of ["/", "/menu"]) {
    await page.goto(route);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", description!);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute("content", description!);

    const [business, menu] = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    );
    businessId ??= business["@id"];
    expect(business["@id"]).toBe(businessId);
    expect(business.hasMenu["@id"]).toBe(menu["@id"]);
    expect(menu.provider["@id"]).toBe(businessId);
    for (const image of [business.logo, ...business.image]) {
      expect((await request.get(image)).ok()).toBe(true);
    }
  }

  for (const category of ["popcorn", "sweet-corn", "soft-serve", "desserts"]) {
    await page.goto(`/menu#${category}`);
    await expect(page.locator('main [role="tabpanel"]:not([hidden]) h2')).toHaveCount(1);
  }
  await expect(page.locator("footer h5")).toHaveCount(0);
});

test("headings remain readable when scripts cannot load", async ({ page }) => {
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  for (const route of ["/", "/menu"]) {
    await page.goto(route);
    const words = page.locator(".sp .wd > span");
    expect(await words.count()).toBeGreaterThan(0);
    for (const word of await words.all()) {
      await expect(word).toHaveCSS("transform", "none");
    }
  }
});

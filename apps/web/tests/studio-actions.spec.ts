import { expect, test } from "@playwright/test";

test("separate stores and browser play without sending events", async ({ page }) => {
  await page.route("**/*", route => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
  await page.addInitScript(() => {
    Object.assign(window, { umami: { track(name: string) { document.body.dataset.action = name; } } });
    document.addEventListener("click", e => e.preventDefault(), true);
  });
  await page.goto("/apps");
  await page.waitForFunction(() => !!document.querySelector("a[href^='https://apps.apple.com']"));
  for (const [host, event] of [["play.google.com", "open-google-play"], ["apps.apple.com", "open-app-store"], ["app.veganiq.site", "open-play"]]) {
    await expect(async () => {
      await page.locator('a[href^="https://' + host + '/"],a[href="https://' + host + '"]').first().dispatchEvent("click");
      await expect(page.locator("body")).toHaveAttribute("data-action", event, { timeout: 300 });
    }).toPass({ timeout: 6000 });
  }
});
for (const slug of ["bauhaus-echo", "such-moon-launch"]) {
  test(slug + " fits narrow phones", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/products/" + slug);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}

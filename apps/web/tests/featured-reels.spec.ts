import { expect, test } from "@playwright/test";

const arthur = '[data-feature="arthur-ride"]';

test("featured reel keeps playing under the pointer when focus moves", async ({
  page,
}) => {
  await page.goto("/");
  const card = page.locator(arthur);
  const link = card.locator("a").first();
  const video = card.locator("video");
  await link.hover();
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0.1);
  await link.focus();
  await link.blur();
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(1);
  await expect(video).toHaveCSS("opacity", "1");
  await expect(card.locator("[data-motion-fallback]")).toHaveCount(0);
  await page.mouse.move(0, 0);
  await expect(video).toHaveJSProperty("paused", true);
  await expect(video).toHaveCSS("opacity", "0");
});

for (const failure of ["blocked", "stalled"]) {
  test(
    "featured reel moves even when video is " + failure,
    async ({ page }) => {
      await page.addInitScript(
        ({ failure, arthur }) => {
          const play = HTMLMediaElement.prototype.play;
          HTMLMediaElement.prototype.play = function () {
            if (!this.closest(arthur)) return play.call(this);
            if (failure === "blocked")
              return Promise.reject(
                new DOMException("Blocked", "NotAllowedError"),
              );
            return Promise.resolve();
          };
        },
        { failure, arthur },
      );
      await page.goto("/");
      const card = page.locator(arthur);
      const fallback = card.locator("[data-motion-fallback]");
      const loaded = page.waitForResponse(
        (r) => r.url().endsWith("/arthur-moonride-motion.webp") && r.ok(),
      );
      await card.hover();
      await expect(fallback).toBeVisible();
      await (await loaded).finished();
      const first = await fallback.screenshot();
      await expect
        .poll(async () => (await fallback.screenshot()).equals(first))
        .toBe(false);
      await page.mouse.move(0, 0);
      await expect(fallback).toHaveCount(0);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await card.hover();
      await expect(fallback).toHaveCount(0);
      await expect(card.locator("video")).toHaveJSProperty("paused", true);
    },
  );
}

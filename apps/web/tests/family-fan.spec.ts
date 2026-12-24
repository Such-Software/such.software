import { expect, test } from "@playwright/test";

test("Bloomword gets a whole move before the four stills rotate", async ({
  page,
}) => {
  await page.goto("/");
  const fan = page.locator(".family-fan");
  const board = fan.locator("[data-bloomword]");
  const video = board.locator("video");
  await fan.hover();
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0.7);
  await expect(board).toHaveAttribute("data-front", "true");
  await expect(video).toHaveCSS("object-fit", "contain");
  await expect(
    fan.locator(".family-card:not([data-bloomword]) img"),
  ).toHaveCount(4);
  await video.evaluate((v: HTMLVideoElement) => {
    v.currentTime = v.duration - 0.25;
  });
  await expect(board).not.toHaveAttribute("data-front", "true");
  await expect(fan.locator("video")).toHaveCount(0);
  await page.mouse.move(0, 0);
  await expect(board).toHaveAttribute("data-front", "true");
  await expect(video).toHaveJSProperty("loop", true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(video).toHaveCount(0);
  await expect(board.locator("img")).toBeVisible();
});

test("reduced motion leaves the Bloomword board on its poster without fetching video", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const clips: string[] = [];
  page.on("request", (r) => {
    if (/bloomword-phone-ranch\.(mp4|webm)/.test(r.url())) clips.push(r.url());
  });
  await page.goto("/");
  const fan = page.locator(".family-fan");
  await fan.hover();
  await expect(fan.locator("[data-front] img")).toHaveAttribute(
    "src",
    /bloomword-phone-ranch\.webp/,
  );
  await expect(fan.locator("video")).toHaveCount(0);
  expect(clips).toEqual([]);
});

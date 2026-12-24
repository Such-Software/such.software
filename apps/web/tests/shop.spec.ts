import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 360, height: 780 } });

test("each studio preview opens the correct shop on a phone", async ({
  page,
}) => {
  await page.goto("/products/webshops");
  const shops = await page.locator("#samples a").evaluateAll((links) =>
    links.map((a) => ({
      href: a.getAttribute("href")!,
      name: a.querySelector("h3")!.textContent!,
    })),
  );
  expect(shops).toHaveLength(5);
  for (const { href, name } of shops) {
    await page.goto(href);
    await expect(
      page.getByRole("region", { name: name + " interactive preview" }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(360);
    if (href.endsWith("yoga") || href.endsWith("coaching")) {
      const click = (name: RegExp) =>
        page.getByRole("button", { name }).first().click();
      await expect(
        page.getByRole("button", { name: /Full/ }).first(),
      ).toBeDisabled();
      await click(/:00 am/);
      await click(/Book a sample/);
      await click(/Reschedule/);
      const times = page
        .getByRole("button", { name: /[0-9]+ am/ })
        .and(page.locator(":enabled"));
      await times.first().click();
      await click(/Move booking/);
      await expect(
        page.getByRole("status").filter({ visible: true }),
      ).toContainText("Booking moved");
      await click(/Cancel booking/);
      await expect(
        page.getByRole("status").filter({ visible: true }),
      ).toContainText("Sample canceled");
    } else {
      await page.getByRole("button", { name: /Add to bag/ }).click();
      await page.getByRole("button", { name: /Simulate/ }).click();
      await expect(page.getByRole("status")).toContainText("No payment taken");
    }
  }
});

test("the Webshops tile keeps each scene inside its frame", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const window = page.locator("[data-shop-window]");
  await window.scrollIntoViewIfNeeded();
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    const cropped = await window.evaluate((box) => {
      const frame = box.getBoundingClientRect();
      const parts = Array.from(box.querySelectorAll("strong, img"));
      if (!parts.length) return ["missing shop scenes"];
      return parts
        .filter((part) => {
          const r = part.getBoundingClientRect();
          if (!r.width) return false;
          return (
            r.left < frame.left - 1 ||
            r.right > frame.right + 1 ||
            r.top < frame.top - 1 ||
            r.bottom > frame.bottom + 1 ||
            part.scrollWidth > part.clientWidth + 1 ||
            (part.tagName === "IMG" &&
              getComputedStyle(part).objectFit === "cover")
          );
        })
        .map((part) => part.textContent || part.getAttribute("src"));
    });
    expect(cropped, "Webshops at " + width).toEqual([]);
  }
});

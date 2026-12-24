// Run on demand after deployment. A branded error page can return 200.
const targets = [
  ["https://occupywallets.art/us", "Occupy Wallets"],
  ["https://shop.bauhausecho.com/us", "Bauhaus Echo"],
  ["https://shop.veganiq.site/us", "Vegan IQ"],
  ...Object.entries({
    yoga: "Sage & Sun",
    coaching: "Compass",
    artisan: "Honeyglow",
    merch: "AURORA",
    crypto: "0xCanvas",
  }).map(([slug, name]) => ["https://such.software/demos/" + slug, name]),
];
await Promise.all(
  targets.map(async ([url, name]) => {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      const html = (await response.text()).replaceAll("&amp;", "&");
      if (
        !response.ok ||
        !html.includes(name) ||
        html.includes("Tenant not found")
      )
        throw new Error("Unexpected shop response (" + response.status + ")");
      console.log("Verified", url);
    } catch (error) {
      console.error("Check failed", url, error.message);
      process.exitCode = 1;
    }
  }),
);

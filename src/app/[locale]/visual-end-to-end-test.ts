import { expect, test } from "@sharadox/test-web-library/end-to-end-test";
import { prepareVisualSnapshot } from "@sharadox/test-web-library/visual-snapshot";

// The default styles (Black, rounded) in both languages, White and square once (as a visitor who picked them), the
// privacy policy and the 404. The 3D canvas is masked (WebGL draws differ by machine); the flat logo under it is not.
for (const [path, styles, name] of [
  ["/en", {}, "home-en"],
  ["/pt", {}, "home-pt"],
  ["/en", { style: "white", "style-corner": "square" }, "home-en-white-square"],
  ["/pt/privacy", {}, "privacy-pt"],
  ["/en/off-the-map", {}, "not-found-en"],
] as const) {
  test(`${name} looks right`, async ({ page }) => {
    await page.addInitScript((chosen) => {
      for (const [key, value] of Object.entries(chosen)) localStorage.setItem(key, value);
    }, styles);
    await prepareVisualSnapshot(page, path);
    await expect(page).toHaveScreenshot(`${name}.png`, {
      fullPage: true,
      mask: [page.locator("div:has(> canvas)")],
      timeout: 40000,
    });
  });
}

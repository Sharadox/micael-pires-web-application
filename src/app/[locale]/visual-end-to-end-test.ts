import { expect, test } from "@sharadox/test-web-library/end-to-end-test";
import { prepareVisualSnapshot } from "@sharadox/test-web-library/visual-snapshot";

for (const locale of ["en", "pt"]) {
  test(`home (${locale}) looks right`, async ({ page }) => {
    await prepareVisualSnapshot(page, `/${locale}`);
    await expect(page).toHaveScreenshot(`home-${locale}.png`, {
      fullPage: true,
      mask: [page.locator("canvas"), page.locator("iframe")],
      timeout: 40000,
    });
  });
}

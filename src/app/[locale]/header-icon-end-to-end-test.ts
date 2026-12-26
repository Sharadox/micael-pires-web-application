import { expect, test } from "@playwright/test";
import type { Locator } from "@playwright/test";

// Every icon in the bar is 14 px, the size of its words (the buttons keep their size): the color and corner
// switches', in both color styles and every corner style.

const size = async (locator: Locator): Promise<[number, number]> => {
  const box = (await locator.boundingBox())!;
  return [Math.round(box.width), Math.round(box.height)];
};

test("every icon in the bar is 14 px, in every color and corner style", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "the switches are in the bar on wide screens");
  await page.goto("/en/privacy");
  const groups = page.getByRole("banner").getByRole("radiogroup").filter({ visible: true });
  const count = await groups.count();
  expect(count).toBeGreaterThanOrEqual(2);
  const corners = groups.nth(count - 1).getByRole("radio");
  for (const color of ["White", "Black"])
    for (let corner = 0; corner < (await corners.count()); corner++) {
      await groups.first().getByRole("radio", { name: color }).click();
      await corners.nth(corner).click();
      const icons = await page.getByRole("banner").locator('[role="radiogroup"] svg').filter({ visible: true }).all();
      expect(icons.length).toBeGreaterThan(0);
      for (const icon of icons) expect(await size(icon)).toEqual([14, 14]);
    }
});

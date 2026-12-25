import { expect, test } from "vitest";
import { markDrawings } from "@sharadox/micael-pires-web-application/content/mark";
import { micaelPiresLlmsText } from "@sharadox/micael-pires-web-application/content/llms-text";
import { sitePages } from "@sharadox/micael-pires-web-application/content/page";

test("the icon of each corner style is the brand's generated drawing, one path on a 32 grid", () => {
  const drawings = markDrawings();
  expect(Object.keys(drawings)).toEqual(["square", "rounded", "circle"]);
  for (const svg of Object.values(drawings)) {
    expect(svg).toContain('viewBox="0 0 32 32"');
    expect(svg.match(/<path/g)).toHaveLength(1);
  }
  expect(drawings.square).not.toBe(drawings.circle);
});

test("llms.txt says who the site is about, its pages, how to reach him, and what it keeps", () => {
  const text = micaelPiresLlmsText();
  expect(text.startsWith("# Micael Pires")).toBe(true);
  for (const part of [
    "https://micaelpires.com/en/privacy",
    "contact@micaelpires.com",
    "https://sharadox.com",
    "No tracking",
  ])
    expect(text).toContain(part);
});

test("the pages: the home page, titled by the name, and the privacy policy", () => {
  expect(sitePages("en").map((page) => [page.path, page.title])).toEqual([
    ["", undefined],
    ["/privacy", "Privacy Policy"],
  ]);
  expect(sitePages("pt")[1]!.description).toMatch(/micaelpires\.com/);
});

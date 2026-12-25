import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { BRAND_ICON } from "@sharadox/micael-pires-web-application/content/static-file";

test("the app icons are files brand-asset-copy serves under /source/", () => {
  const listed = JSON.parse(readFileSync(join(import.meta.dirname, "../../../brand-asset.json"), "utf8")) as {
    files: string[];
  };
  for (const size of ["192x192.png", "512x512.png", "index.png"])
    expect(listed.files).toContain(`${BRAND_ICON.replace("/source/", "")}/${size}`);
});

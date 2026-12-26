import { readFileSync } from "node:fs";
import { join } from "node:path";

/** The corner styles the Micael Pires icon is drawn in, as the corner style group names them. */
export const CORNERS = ["square", "rounded", "circle"] as const;
export type Corner = (typeof CORNERS)[number];

/** The brand library's generated files (its package's `distribution`, which `./source/*` exports). */
const BRAND = join(process.cwd(), "node_modules/@sharadox/micael-pires-brand-web-library/distribution");

/**
 * The Micael Pires icon of each corner style as its generated SVG (`icon/<corner>/black/brand/index.svg`), read on the
 * server at build time and handed to the floating 3D logo, which extrudes its path: never redrawn by hand.
 *
 * @example
 * markDrawings().rounded; // '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" …'
 */
export function markDrawings(): Record<Corner, string> {
  return Object.fromEntries(
    CORNERS.map((corner) => [corner, readFileSync(join(BRAND, `icon/${corner}/black/brand/index.svg`), "utf8")]),
  ) as Record<Corner, string>;
}

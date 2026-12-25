import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { renderShareImage } from "@sharadox/sharadox-web-library/component/share-image";
import type { ShareImageOptions } from "@sharadox/sharadox-web-library/component/share-image/type";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";

/** The white "[icon] Micael Pires" logotype, the brand's generated file, for the black card. */
const LOGOTYPE = join(
  process.cwd(),
  "node_modules/@sharadox/micael-pires-brand-web-library/distribution",
  "logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand/index.svg",
);
/** The card's logo height, as on sharadox.com's cards. */
const HEIGHT = 36;

/**
 * micaelpires.com's share card: Sharadox's card (sharadox-web-library's renderShareImage) on plain black, with the
 * Micael Pires logotype, the page's title (the name on the home page) and the site's address.
 *
 * @example
 * await renderMicaelPiresShareImage({ locale: "en", width: 1200, height: 630, title: "Privacy Policy" });
 */
export async function renderMicaelPiresShareImage(options: ShareImageOptions) {
  const svg = await readFile(LOGOTYPE, "utf8");
  const [, width, height] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg)!.map(Number);
  const logo = {
    src: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`,
    width: Math.round((width! / height!) * HEIGHT),
    height: HEIGHT,
  };
  return renderShareImage({ ...options, logo, headline: [SITE.name], background: false, site: SITE.domain });
}

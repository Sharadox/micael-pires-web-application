import { webManifest } from "@sharadox/metadata-web-library/manifest";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { BRAND_ICON } from "@sharadox/micael-pires-web-application/content/static-file";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";

/**
 * Installable, online only. Every icon is the brand's own generated file (micael-pires-brand-web-library
 * icon/rounded/black/brand/add/background/square/black/background): `/icon.svg` (src/app, a copy of its index.svg),
 * and the 192 and 512 PNGs served from /source/ (the 512 one also maskable: the mark is the middle half, inside the
 * safe zone).
 */
export default function manifest() {
  return webManifest({
    name: SITE.name,
    description: SITE.description[LOCALES.defaultLocale],
    backgroundColor: SITE.themeColor,
    themeColor: SITE.themeColor,
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: `${BRAND_ICON}/192x192.png`, sizes: "192x192", type: "image/png" },
      { src: `${BRAND_ICON}/512x512.png`, sizes: "512x512", type: "image/png" },
      { src: `${BRAND_ICON}/512x512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  });
}

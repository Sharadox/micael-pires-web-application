import { webManifest } from "@sharadox/metadata-web-library/manifest";
import { SITE } from "@sharadox/template-client-web-library/content/site";

/** Installable, online only. */
export default function manifest() {
  return webManifest({
    name: SITE.name,
    shortName: SITE.name,
    backgroundColor: "#ffffff",
    themeColor: SITE.themeColor,
  });
}

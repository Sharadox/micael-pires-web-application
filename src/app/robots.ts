import { robots } from "@sharadox/metadata-web-library/robots";
import { SITE } from "@sharadox/template-client-web-library/content/site";

/** Previews stay out of search engines until the site launches. */
export default function robotRules() {
  return robots({ url: SITE.url, indexable: SITE.indexable });
}

import { robots } from "@sharadox/metadata-web-library/robots";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";

export default function robotRules() {
  return robots({ url: SITE.url, indexable: SITE.indexable });
}

import { localizedSitemap } from "@sharadox/metadata-web-library/sitemap";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { PRIVACY_PAGE } from "@sharadox/sharadox-web-library/content/privacy";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";

export default function sitemap() {
  return [
    ...localizedSitemap({ url: SITE.url, locales: LOCALES, otherPriority: 0.9 }),
    ...localizedSitemap({
      url: SITE.url,
      locales: LOCALES,
      paths: [PRIVACY_PAGE.path],
      priority: 0.2,
      otherPriority: 0.2,
      changeFrequency: "yearly",
    }),
  ];
}

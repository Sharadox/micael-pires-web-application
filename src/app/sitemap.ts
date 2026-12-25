import { localizedSitemap } from "@sharadox/metadata-web-library/sitemap";
import { LOCALES } from "@sharadox/template-client-web-library/content/locale";
import { PRIVACY_PAGE } from "@sharadox/template-client-web-library/content/privacy";
import { SITE } from "@sharadox/template-client-web-library/content/site";

export default function sitemap() {
  return [
    ...localizedSitemap({ url: SITE.url, locales: LOCALES, changeFrequency: "weekly" }),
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

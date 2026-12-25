import { translate } from "@sharadox/internationalization-web-library/translate";
import { PRIVACY_PAGE } from "@sharadox/sharadox-web-library/content/privacy";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";

/** The privacy policy page's description on micaelpires.com. */
export const PRIVACY_DESCRIPTION = {
  en: "What micaelpires.com keeps, why, who handles it, and your rights.",
  pt: "O que o micaelpires.com guarda, porquê, quem o trata, e os seus direitos.",
} as const;

/**
 * Every page of micaelpires.com in a language: its path after the locale, title and description (the home page has
 * no title of its own; its card and tab show the name). The metadata, the sitemap and the share cards read it.
 *
 * @example
 * sitePages("en").map((page) => page.path); // ["", "/privacy"]
 */
export function sitePages(locale: Locale) {
  return [
    { path: "", title: undefined, description: translate(SITE.description, locale) },
    {
      path: PRIVACY_PAGE.path,
      title: translate(PRIVACY_PAGE.title, locale),
      description: translate(PRIVACY_DESCRIPTION, locale),
    },
  ];
}

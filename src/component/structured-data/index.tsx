import { translate } from "@sharadox/internationalization-web-library/translate";
import { StructuredData as JsonLinkedData } from "@sharadox/metadata-web-library/structured-data";
import { structuredDataGraph } from "@sharadox/metadata-web-library/structured-data-graph";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";
import type { StructuredDataProperties } from "@sharadox/micael-pires-web-application/component/structured-data/type";

/** The icon search engines show for the person: the brand's own generated picture, served under /source/. */
export const PICTURE = "/source/icon/rounded/black/brand/add/background/square/black/background/index.png";

/**
 * What the site is, for search engines and AI assistants (JSON-LD): Micael Pires, a Person, founder of Sharadox and
 * working there, with his other profiles; and the website, in the page's language.
 *
 * @example
 * <StructuredData locale="en" />
 */
export function StructuredData({ locale }: StructuredDataProperties) {
  const person = `${SITE.url}/#person`;
  return (
    <JsonLinkedData
      data={structuredDataGraph(
        {
          "@type": "Person",
          "@id": person,
          name: SITE.name,
          url: SITE.url,
          image: `${SITE.url}${PICTURE}`,
          email: `mailto:${SITE.email}`,
          description: translate(SITE.description, locale),
          jobTitle: translate({ en: "Founder", pt: "Fundador" }, locale),
          worksFor: { "@type": "Organization", name: SITE.company.name, url: SITE.company.url },
          address: { "@type": "PostalAddress", addressRegion: "Algarve", addressCountry: "PT" },
          sameAs: [...SITE.sameAs, SITE.company.url],
        },
        {
          "@type": "WebSite",
          "@id": `${SITE.url}/#website`,
          name: SITE.name,
          url: SITE.url,
          inLanguage: LOCALES.languageTag(locale),
          author: { "@id": person },
          publisher: { "@id": person },
        },
      )}
    />
  );
}

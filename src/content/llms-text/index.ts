import { llmsText } from "@sharadox/metadata-web-library/llms-text";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";

/**
 * micaelpires.com for AI assistants (llmstxt.org): who it is about, what is there, what it keeps.
 *
 * @example
 * micaelPiresLlmsText().startsWith("# Micael Pires"); // true
 */
export function micaelPiresLlmsText(): string {
  return llmsText({
    title: SITE.name,
    summary: SITE.description.en,
    details:
      "The personal website of Micael Pires, founder of Sharadox (https://sharadox.com), a brand studio in the Algarve, Portugal. The home page shows his logo; Sharadox made the site.",
    sections: [
      {
        title: "Pages",
        lines: [
          `[Home](${SITE.url}/en): the Micael Pires logo, in English ([Portuguese](${SITE.url}/pt))`,
          `[Privacy Policy](${SITE.url}/en/privacy): what the site keeps and who handles it ([Portuguese](${SITE.url}/pt/privacy))`,
        ],
      },
      {
        title: "Contact",
        lines: [
          `Email: ${SITE.email}`,
          `Company: [Sharadox](${SITE.company.url})`,
          ...SITE.sameAs.map((url) => `Elsewhere: ${url}`),
        ],
      },
      {
        title: "Cookies and browser storage",
        lines: [
          "No tracking and no analytics. The site keeps only what it needs to work: a cookie with the chosen language, and in the browser's storage the chosen color and corner styles and the answer to the cookie panel, which says so.",
        ],
      },
    ],
  });
}

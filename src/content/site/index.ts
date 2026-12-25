import type { Translated } from "@sharadox/sharadox-web-library/content/locale/type";

/** The year micaelpires.com began, where its copyright years start. */
export const FOUNDED = 2026;

/**
 * Who micaelpires.com is about and belongs to, for the metadata, the structured data, the footer, the privacy policy,
 * llms.txt and the share cards. Every page is indexable (owner's decision, 2026-12-25).
 */
export const SITE = {
  name: "Micael Pires",
  url: "https://micaelpires.com",
  domain: "micaelpires.com",
  email: "contact@micaelpires.com",
  description: {
    en: "Micael Pires: founder of Sharadox, the brand studio in the Algarve, Portugal.",
    pt: "Micael Pires: fundador da Sharadox, o estúdio de marca no Algarve, Portugal.",
  } satisfies Translated,
  keywords: {
    en: ["Micael Pires", "Sharadox", "founder", "brand studio", "Algarve", "Portugal"],
    pt: ["Micael Pires", "Sharadox", "fundador", "estúdio de marca", "Algarve", "Portugal"],
  },
  /** Sharadox, the company Micael Pires founded: the structured data's `worksFor` and `founder` link. */
  company: { name: "Sharadox", url: "https://sharadox.com" },
  /** Where else Micael Pires is (the structured data's `sameAs`). */
  sameAs: ["https://github.com/MicaelPiresCom"],
  /** The background of the installed app and of the browser's bar before the style applies: the default, Black. */
  themeColor: "#000000",
  /** Search engines and AI crawlers read every page, from the start (owner, 2026-12-25). */
  indexable: true,
} as const;

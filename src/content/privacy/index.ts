import type { PrivacyOptions } from "@sharadox/privacy-web-library/privacy-policy/type";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";

/**
 * What micaelpires.com really keeps and who handles it: no form, no account yet, nothing that tracks; the language
 * (a cookie), the color and corner styles and the cookie answer (in the browser). Change it whenever any of that
 * changes, and move `updated` to that day.
 */
export const PRIVACY: PrivacyOptions = {
  controller: { name: SITE.name, address: "Algarve, Portugal", email: SITE.email, website: SITE.url },
  updated: "2026-12-25",
  consentRecord: true,
  remembered: [
    { en: "the language you chose", pt: "o idioma que escolheu" },
    { en: "the color and corner styles you chose", pt: "os estilos de cor e de cantos que escolheu" },
  ],
  recipients: [
    {
      name: "Vercel",
      purpose: { en: "hosts the website", pt: "aloja o website" },
      location: { en: "United States", pt: "Estados Unidos" },
    },
    {
      name: "Proton",
      purpose: {
        en: "hosts the mailbox your emails to contact@micaelpires.com arrive in",
        pt: "aloja a caixa de correio onde chegam os seus emails para contact@micaelpires.com",
      },
      location: { en: "Switzerland", pt: "Suíça" },
    },
  ],
};

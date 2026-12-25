import type { Metadata } from "next";
import { LocaleTransitionStyle } from "@sharadox/internationalization-web-library/locale-transition-style";
import { separated } from "@sharadox/web-library/text/separated";
import { Consent } from "@sharadox/template-client-web-library/component/consent";
import { SITE } from "@sharadox/template-client-web-library/content/site";
import { LOCALES } from "@sharadox/template-client-web-library/content/locale";
import { body, display } from "@sharadox/micael-pires-web-application/app/font";
import { NotFoundPage } from "@sharadox/micael-pires-web-application/component/not-found-page";
import "@sharadox/micael-pires-web-application/style/global/index.scss";

// Addresses no route answers at all (files that don't exist, for example): the same 404, in the default language.
export const metadata: Metadata = { title: separated("404", SITE.name), robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang={LOCALES.languageTag(LOCALES.defaultLocale)} className={`${display.variable} ${body.variable}`}>
      <head>
        <LocaleTransitionStyle />
      </head>
      <body>
        <NotFoundPage />
        <Consent locale={LOCALES.defaultLocale} />
      </body>
    </html>
  );
}

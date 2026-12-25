import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import { LocaleTransitionStyle } from "@sharadox/internationalization-web-library/locale-transition-style";
import { StyleScript } from "@sharadox/style-web-library/style-script";
import { SmoothScroll } from "@sharadox/scroll-web-library/smooth-scroll";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { CORNER_STYLES } from "@sharadox/sharadox-web-library/content/style";
import { separated } from "@sharadox/web-library/text/separated";
import { NotFoundPage } from "@sharadox/micael-pires-web-application/component/not-found-page";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";
import "@sharadox/micael-pires-web-application/style/global/index.scss";

// Addresses no route answers at all (files that don't exist, for example): the same 404, in the default language.
export const metadata: Metadata = { title: separated("404", SITE.name), robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html
      lang={LOCALES.languageTag(LOCALES.defaultLocale)}
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <StyleScript configuration={CORNER_STYLES} />
        <LocaleTransitionStyle />
      </head>
      <body id="top">
        <SmoothScroll />
        <NotFoundPage />
      </body>
    </html>
  );
}

import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { LocaleTransitionStyle } from "@sharadox/internationalization-web-library/locale-transition-style";
import { pageMetadata } from "@sharadox/metadata-web-library/page-metadata";
import { StyleScript } from "@sharadox/style-web-library/style-script";
import { SmoothScroll } from "@sharadox/scroll-web-library/smooth-scroll";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { CORNER_STYLES } from "@sharadox/sharadox-web-library/content/style";
import { separated } from "@sharadox/web-library/text/separated";
import { StructuredData } from "@sharadox/micael-pires-web-application/component/structured-data";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";
import "@sharadox/micael-pires-web-application/style/global/index.scss";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.staticParams();
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "dark light",
};

/** The site's metadata, for this layout and for the home page beside it (which re-exports it). */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.isLocale(locale)) return {};
  return pageMetadata({
    name: SITE.name,
    url: SITE.url,
    locales: LOCALES,
    locale,
    title: separated(SITE.name, translate({ en: "Founder of Sharadox", pt: "Fundador da Sharadox" }, locale)),
    titleTemplate: separated("%s", SITE.name),
    description: translate(SITE.description, locale),
    keywords: SITE.keywords[locale],
    indexable: SITE.indexable,
  });
}

export default async function Layout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!LOCALES.isLocale(locale)) notFound();
  return (
    // The style script sets data-style-* on <html> before React loads, so the attributes differ on purpose.
    <html
      lang={LOCALES.languageTag(locale)}
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <StyleScript configuration={CORNER_STYLES} />
        <LocaleTransitionStyle />
      </head>
      <body id="top">
        <StructuredData locale={locale} />
        <SmoothScroll />
        {children as ReactNode}
      </body>
    </html>
  );
}

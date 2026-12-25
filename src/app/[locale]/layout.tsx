import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Consent } from "@sharadox/template-client-web-library/component/consent";
import { StructuredData } from "@sharadox/template-client-web-library/component/structured-data";
import { SITE } from "@sharadox/template-client-web-library/content/site";
import { LOCALES } from "@sharadox/template-client-web-library/content/locale";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { pageMetadata } from "@sharadox/metadata-web-library/page-metadata";
import { LocaleTransitionStyle } from "@sharadox/internationalization-web-library/locale-transition-style";
import { separated } from "@sharadox/web-library/text/separated";
import { body, display } from "@sharadox/micael-pires-web-application/app/font";
import "@sharadox/micael-pires-web-application/style/global/index.scss";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.staticParams();
export const viewport: Viewport = { themeColor: SITE.themeColor };

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.isLocale(locale)) return {};
  return pageMetadata({
    name: SITE.name,
    url: SITE.url,
    locales: LOCALES,
    locale,
    title: separated(SITE.name, translate(SITE.description, locale)),
    description: translate(SITE.description, locale),
    indexable: SITE.indexable,
  });
}

export default async function Layout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!LOCALES.isLocale(locale)) notFound();
  return (
    <html lang={LOCALES.languageTag(locale)} className={`${display.variable} ${body.variable}`}>
      <head>
        <LocaleTransitionStyle />
      </head>
      <body>
        <StructuredData locale={locale} />
        {children as ReactNode}
        <Consent locale={locale} />
      </body>
    </html>
  );
}

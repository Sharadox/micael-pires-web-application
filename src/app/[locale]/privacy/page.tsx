import type { Metadata } from "next";
import { pageMetadata } from "@sharadox/metadata-web-library/page-metadata";
import { PrivacyPage } from "@sharadox/sharadox-web-library/component/privacy-page";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import { PRIVACY_PAGE } from "@sharadox/sharadox-web-library/content/privacy";
import { separated } from "@sharadox/web-library/text/separated";
import { Frame } from "@sharadox/micael-pires-web-application/component/frame";
import { sitePages } from "@sharadox/micael-pires-web-application/content/page";
import { PRIVACY } from "@sharadox/micael-pires-web-application/content/privacy";
import { SITE } from "@sharadox/micael-pires-web-application/content/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const { title, description } = sitePages(locale).find((page) => page.path === PRIVACY_PAGE.path)!;
  return pageMetadata({
    name: SITE.name,
    url: SITE.url,
    locales: LOCALES,
    locale,
    path: PRIVACY_PAGE.path,
    title: separated(title!, SITE.name),
    description,
    indexable: SITE.indexable,
  });
}

export default async function Privacy({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  return (
    <Frame locale={locale} path={PRIVACY_PAGE.path}>
      <PrivacyPage locale={locale} policy={PRIVACY} />
    </Frame>
  );
}

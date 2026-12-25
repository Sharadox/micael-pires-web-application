import type { Metadata } from "next";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { PrivacyPage } from "@sharadox/template-client-web-library/component/privacy-page";
import { SITE } from "@sharadox/template-client-web-library/content/site";
import type { Locale } from "@sharadox/template-client-web-library/content/locale/type";
import { PRIVACY_PAGE } from "@sharadox/template-client-web-library/content/privacy";
import { PageFrame } from "@sharadox/template-client-web-library/component/page-frame";
import { siteMetadata } from "@sharadox/template-client-web-library/utility/site-metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return siteMetadata({
    locale,
    path: PRIVACY_PAGE.path,
    title: translate(PRIVACY_PAGE.title, locale),
    description: translate(SITE.description, locale),
  });
}

export default async function Privacy({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  return (
    <PageFrame locale={locale} path={PRIVACY_PAGE.path}>
      <PrivacyPage locale={locale} />
    </PageFrame>
  );
}

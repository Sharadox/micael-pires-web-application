import { translate } from "@sharadox/internationalization-web-library/translate";
import { PageFrame } from "@sharadox/template-client-web-library/component/page-frame";
import { Section } from "@sharadox/template-client-web-library/component/section";
import { SectionHeading } from "@sharadox/template-client-web-library/component/section-heading";
import type { Locale } from "@sharadox/template-client-web-library/content/locale/type";
import { NAVIGATION } from "@sharadox/template-client-web-library/content/navigation";
import { SITE } from "@sharadox/template-client-web-library/content/site";

/** The home page: one section per navigation link. Replace them with the site's own design. */
export default async function Page({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const [about, contact] = NAVIGATION.links;
  return (
    <PageFrame locale={locale}>
      <Section id={about.id}>
        <h1>{SITE.name}</h1>
        <SectionHeading title={translate(about, locale)} text={translate(SITE.description, locale)} />
      </Section>
      <Section id={contact.id}>
        <SectionHeading title={translate(contact, locale)} text={SITE.email} />
      </Section>
    </PageFrame>
  );
}

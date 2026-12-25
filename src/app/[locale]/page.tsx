import { Frame } from "@sharadox/micael-pires-web-application/component/frame";
import { Home } from "@sharadox/micael-pires-web-application/component/home";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

// The home page's metadata is the site's own (see the layout).
export { generateMetadata } from "@sharadox/micael-pires-web-application/app/[locale]/layout";

export default async function Page({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  return (
    <Frame locale={locale}>
      <Home locale={locale} />
    </Frame>
  );
}

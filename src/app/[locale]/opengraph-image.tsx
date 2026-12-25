import { localizedShareImage } from "@sharadox/metadata-web-library/route";
import { renderShareImage } from "@sharadox/template-client-web-library/component/share-image";
import { LOCALES } from "@sharadox/template-client-web-library/content/locale";
import { SITE } from "@sharadox/template-client-web-library/content/site";

const share = localizedShareImage({ locales: LOCALES, alt: SITE.name, render: renderShareImage });
export const { size, contentType, alt, generateStaticParams } = share;
export default share.image;

import { socialImageRoute } from "@sharadox/metadata-web-library/route";
import { renderSocialImage } from "@sharadox/template-client-web-library/component/social-image";
import { LOCALES } from "@sharadox/template-client-web-library/content/locale";

/** Every social image, drawn once at build time for each language (a route has no layout to take the languages from). */
export const dynamic = "force-static";
export const dynamicParams = false;

/**
 * The images to post on social media (`/en/social/landscape.png`, `/pt/social/portrait-headline.png`…): the name on
 * the sunset deck photo, landscape and portrait, alone or with the tagline.
 */
export const { GET, generateStaticParams } = socialImageRoute({ locales: LOCALES, render: renderSocialImage });

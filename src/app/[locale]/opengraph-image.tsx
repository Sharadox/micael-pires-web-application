import { SITE } from "@sharadox/micael-pires-web-application/content/site";
import { pageShareCard } from "@sharadox/micael-pires-web-application/utility/page-share-card";

/** The home page's share card in each language: the name, its alt text the name too. */
const card = pageShareCard("", SITE.name);
export const { size, contentType, alt, generateStaticParams } = card;
export default card.image;

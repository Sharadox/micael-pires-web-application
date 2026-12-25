import { pageShareCard } from "@sharadox/micael-pires-web-application/utility/page-share-card";

/** The privacy policy's own share card, with its title in each language. */
const card = pageShareCard("/privacy");
export const { size, contentType, alt, generateStaticParams } = card;
export default card.image;

import { securityTextRoute } from "@sharadox/metadata-web-library/route";
import { SITE } from "@sharadox/template-client-web-library/content/site";

export const dynamic = "force-static";

/** How to report a security problem in the site (RFC 9116): to Sharadox, who builds and looks after it. */
export const { GET } = securityTextRoute({
  contact: `mailto:${SITE.agency.email}`,
  url: SITE.url,
  preferredLanguages: ["en", "pt"],
});

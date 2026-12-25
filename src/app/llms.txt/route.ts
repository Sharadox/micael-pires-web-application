import { textRoute } from "@sharadox/metadata-web-library/route";
import { llmsText } from "@sharadox/template-client-web-library/utility/llms-text";

export const dynamic = "force-static";

/** A plain summary of the company for AI assistants (llmstxt.org). */
export const { GET } = textRoute(llmsText);

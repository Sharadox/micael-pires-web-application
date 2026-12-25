import { textRoute } from "@sharadox/metadata-web-library/route";
import { micaelPiresLlmsText } from "@sharadox/micael-pires-web-application/content/llms-text";

export const dynamic = "force-static";

/** A plain summary of micaelpires.com for AI assistants (llmstxt.org). */
export const { GET } = textRoute(micaelPiresLlmsText);

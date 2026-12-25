import { defineNextConfiguration } from "@sharadox/next-js-configuration-web-library/next-configuration";
import { LOCALES } from "@sharadox/template-client-web-library/content/locale";

// The site lives on its Sharadox preview address (Vercel team only, never indexed) until it launches on the client's
// own domain; every vercel.app address redirects there. `new-site` writes both names.
export default defineNextConfiguration({
  root: new URL("./", import.meta.url),
  styleLibrary: "@sharadox/template-client-web-library",
  locales: LOCALES,
  productionDomain: "micaelpires.com",
  next: { images: { formats: ["image/avif", "image/webp"] } },
});

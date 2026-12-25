import { defineNextConfiguration } from "@sharadox/next-js-configuration-web-library/next-configuration";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";

// micaelpires.com on every branch (development.micaelpires.com, <feature>.development.micaelpires.com), never vercel.app.
export default defineNextConfiguration({
  root: new URL("./", import.meta.url),
  styleLibrary: "@sharadox/sharadox-web-library",
  locales: LOCALES,
  productionDomain: "micaelpires.com",
});

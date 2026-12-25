import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface SignInProperties {
  locale: Locale;
  /** The page's address on this site, to come back to after signing in. */
  page: string;
}

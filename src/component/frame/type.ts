import type { ReactNode } from "react";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";

export interface FrameProperties {
  locale: Locale;
  /** The page's path after the locale ("/privacy"); the home page by default. */
  path?: string;
  children: ReactNode;
}

import type { Corner } from "@sharadox/micael-pires-web-application/content/mark";

export interface FloatingLogoProperties {
  /** The icon of each corner style as its generated SVG (`markDrawings`). */
  drawings: Record<Corner, string>;
  /** Accessible name of the logo. */
  label: string;
}

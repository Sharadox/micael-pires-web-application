import { Instrument_Serif, Manrope } from "next/font/google";

/** The site's type: Instrument Serif for display, Manrope for text (shared by the layout and the global 404). */
export const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
});
export const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

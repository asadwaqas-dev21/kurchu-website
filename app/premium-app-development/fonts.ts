import {
  Inter,
  Inter_Tight,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// Mono is only used for small labels and inside the phone mock-ups, never in the headline or body, so it
// isn't preloaded: that keeps it from competing with the fonts the first paint needs on slow connections.
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

/** Class names that declare every font variable the page stylesheet reads. */
export const fontVariables = [
  inter.variable,
  interTight.variable,
  instrumentSerif.variable,
  jetbrainsMono.variable,
].join(" ");

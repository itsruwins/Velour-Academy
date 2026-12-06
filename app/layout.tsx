import type { Metadata, Viewport } from "next";
import {
  Caveat,
  Geist_Mono,
  Geist_Pixel,
  Instrument_Sans,
  Manrope,
} from "next/font/google";
import "./globals.css";

// Text and UI.
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

// Headlines and the wordmark, set heavy (800) so they lead against the light sans.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

// Handwritten notes inside the drawn study-sheet charts only, never for UI text.
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: "600",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const geistPixel = Geist_Pixel({
  variable: "--font-geist-pixel",
  subsets: ["latin"],
  // Next ships no fallback metrics for this face; it is display-only, so skip the adjusted fallback.
  adjustFontFallback: false,
  // Only the styleguide uses it now (the wordmark moved to Manrope); don't preload it on every page.
  preload: false,
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  title: {
    default: "Velour",
    template: "%s · Velour",
  },
  description:
    "Velour is a trading community. Sign in with Discord, link your broker account, and open the learning library.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

// Applies a saved theme before the first paint, so a dark-mode choice never flashes light.
// Keep the key in step with THEME_STORAGE_KEY in features/shared/ui/theme-toggle.tsx.
const themeScript = `try{var t=localStorage.getItem("velour-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The theme script sets data-theme before React hydrates.
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${manrope.variable} ${caveat.variable} ${geistMono.variable} ${geistPixel.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-canvas text-ink">{children}</body>
    </html>
  );
}

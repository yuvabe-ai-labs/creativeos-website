import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

/*
  Plenty v1 type: Bricolage Grotesque for display, Inter for everything else.
  Both are local files, so builds need no network and the fonts cannot change
  underneath the site; next/font serves them from our own domain either way.

  Bricolage ships as one variable file, subset to Latin (plus ₹ for the
  pricing) and cut down to the axes the site uses: weight 400-800 and optical
  size 12-96. Width is pinned at 100. Optical size is left to the browser's
  default `font-optical-sizing: auto`, so a 72px headline gets the tight
  display cut and an 18px label the open text cut from the same file.

  Inter is the official 4.1 release (rsms/inter), cut the way Google Fonts
  serves it: the weight axis 100-900 only, optical size pinned at 14 (the text
  cut), so it renders as the Google-hosted copy did. Subset to Google's Latin
  range plus ₹, the arrows, × and Δ used in the copy; tabular figures kept.
*/
const bricolage = localFont({
  src: "../fonts/BricolageGrotesque-Variable.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-bricolage",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const inter = localFont({
  src: "../fonts/Inter-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Plenty | Faster D2C Reel and Post Production",
  description:
    "Plenty helps D2C agencies produce reels and static posts faster by combining brand context, market signals, previous generations, and reusable production learning.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden">{children}</body>
    </html>
  );
}

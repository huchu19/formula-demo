import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Level Maths Formula Sheet (AQA) – concept demo by Hussain Naqvi",
  description:
    "Every A Level Maths formula on one fast, searchable page, with the ones you must memorise marked. A concept demo built for MyMathsCloud.",
  // A demo, so keep it out of Google rather than competing with the real site.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f766e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="bg-stone-50 font-sans text-zinc-900 antialiased">{children}</body>
    </html>
  );
}

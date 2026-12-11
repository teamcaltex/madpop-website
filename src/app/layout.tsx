import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const anton = localFont({
  src: "../../public/fonts/anton-400.woff2",
  variable: "--font-anton",
  display: "swap",
  adjustFontFallback: false,
});
const barlow = localFont({
  src: [
    { path: "../../public/fonts/barlow-condensed-600.woff2", weight: "600" },
    { path: "../../public/fonts/barlow-condensed-700.woff2", weight: "700" },
  ],
  variable: "--font-barlow",
  display: "swap",
  adjustFontFallback: false,
});
const caveat = localFont({
  src: [
    { path: "../../public/fonts/caveat-500.woff2", weight: "500" },
    { path: "../../public/fonts/caveat-600.woff2", weight: "600" },
  ],
  variable: "--font-caveat",
  display: "swap",
  adjustFontFallback: false,
});
const cormorant = localFont({
  src: [
    { path: "../../public/fonts/cormorant-garamond-400.woff2", weight: "400" },
    { path: "../../public/fonts/cormorant-garamond-500.woff2", weight: "500" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: false,
});

const title = "MADPOP Kozhikode | Gourmet Popcorn & Cheese Sweet Corn";
const description =
  "Visit MADPOP at Gokulam Galleria, Kozhikode for gourmet popcorn, signature caramel popcorn, cheese sweet corn, soft serve and desserts.";
export const metadata: Metadata = {
  title: { default: title, template: "%s | MADPOP Kozhikode" },
  description,
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    siteName: "MADPOP",
    locale: "en_IN",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
  icons: { icon: "/images/favicon.svg" },
  other: { "geo.region": "IN-KL", "geo.placename": "Kozhikode" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6e9d3",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${anton.variable} ${barlow.variable} ${caveat.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

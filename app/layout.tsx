import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

const title = "Mel Medicated Confectionery PLC";
const description = "Mel Medicated Confectionery PLC is developing a vitamin C gummy. Currently in pre-production.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mel-medicated.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: title, title, description, images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#ffb020" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

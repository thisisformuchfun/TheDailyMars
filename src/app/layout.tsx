import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://thedailymars.com"
  ),
  title: {
    default: "The Daily Mars | Earth News for Bewildered Martians",
    template: "%s | The Daily Mars",
  },
  description:
    "A satirical news site delivering Earth's headlines from the perspective of a confused Martian anthropologist. Updated daily from Olympus Mons.",
  keywords: ["satire", "news", "Mars", "humor", "parody", "Martian"],
  authors: [{ name: "Zyx-47, Martian Anthropologist" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "The Daily Mars",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Playfair+Display:wght@400;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

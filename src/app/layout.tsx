import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCTABar } from "@/components/layout/MobileCTABar";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessJsonLd, personJsonLd, websiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/content";
import "./globals.css";

// Polices auto-hébergées (woff2 latin dans src/fonts/, voir
// scripts/download-fonts.mjs). next/font/local n'effectue aucun fetch réseau
// au build, contrairement à next/font/google : builds fiables et reproductibles.
const baloo = localFont({
  src: "../fonts/baloo2-latin.woff2",
  weight: "400 700",
  variable: "--font-display",
  display: "swap",
});

const nunito = localFont({
  src: "../fonts/nunito-latin.woff2",
  weight: "200 1000",
  variable: "--font-body",
  display: "swap",
});

const caveat = localFont({
  src: "../fonts/caveat-latin.woff2",
  weight: "400 700",
  variable: "--font-hand",
  display: "swap",
});

// Lettrage des onomatopées de BD (« Fshhh… », « Plic ! »)
const bangers = localFont({
  src: "../fonts/bangers-400-latin.woff2",
  weight: "400",
  variable: "--font-sfx",
  display: "swap",
});

// URL canonique de production. La variable d'env reste prioritaire (preview, staging),
// mais le repli pointe désormais vers le domaine réel — plus de fuite « localhost »
// dans les balises Open Graph / canonical en production.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Magnétiseuse à Longwy, magnétisme & soins énergétiques | Véronique Kaba",
    template: "%s | Véronique Kaba",
  },
  description:
    "Magnétiseuse et énergéticienne à Longwy depuis 2015. Soins personnalisés (40 min, 60 €) pour soulager douleurs, stress et fatigue, coupe de feu, recouvrement d'âme et formation. Présentiel (15 km autour de Longwy) ou à distance en visio.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Magnétiseuse à Longwy, magnétisme & soins énergétiques",
    description:
      "Soins énergétiques, magnétisme, coupe de feu et recouvrement d'âme à Longwy et à distance. Depuis 2015, avec bienveillance et écoute.",
    url: siteUrl,
    siteName: "Véronique Kaba",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        // Format 1200 x 630 : ratio attendu par X/Twitter et LinkedIn.
        // (l'ancienne image était carrée et déclarée 1200x1200 alors qu'elle
        // faisait 1024x1024 — dimensions fausses, aperçu rogné)
        url: "/images/og-partage.webp",
        width: 1200,
        height: 630,
        alt: "Véronique Kaba, magnétiseuse à Longwy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magnétiseuse à Longwy, magnétisme & soins énergétiques",
    description:
      "Soins énergétiques, magnétisme, coupe de feu et recouvrement d'âme à Longwy et à distance.",
    images: ["/images/og-partage.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${baloo.variable} ${nunito.variable} ${caveat.variable} ${bangers.variable} min-h-screen flex flex-col`}
      >
        <JsonLd data={[localBusinessJsonLd(), personJsonLd(), websiteJsonLd()]} />
        <MotionProvider>
          <SiteChrome>
            <Header />
          </SiteChrome>
          <main className="flex-1">{children}</main>
          <SiteChrome>
            <Footer />
            {/* Réserve la hauteur de la barre CTA fixe (mobile) pour ne rien masquer */}
            <div className="h-24 lg:hidden" aria-hidden />
            <MobileCTABar />
          </SiteChrome>
        </MotionProvider>
      </body>
    </html>
  );
}

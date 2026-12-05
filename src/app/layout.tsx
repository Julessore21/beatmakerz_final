import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { AudioPlayerProvider } from "@/context/AudioPlayerContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { PlayerBar } from "@/components/shop/PlayerBar";
import { PAGES, SHARE_IMAGE, siteVerification } from "@/lib/seo";
import { absoluteUrl, SITE, SITE_URL } from "@/lib/site";

// Références écrites en entier : Next remplace les NEXT_PUBLIC_* à la construction (comme l'adresse de l'API).
const verification = siteVerification({
  NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  NEXT_PUBLIC_BING_SITE_VERIFICATION: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE.name,
  title: { default: PAGES.home.title, template: "%s · Beatmakerz" },
  description: PAGES.home.description,
  authors: [{ name: SITE.name, url: absoluteUrl("/") }],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "fr_FR",
    title: PAGES.home.title,
    description: PAGES.home.description,
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", title: PAGES.home.title, description: PAGES.home.description, images: [SHARE_IMAGE.url] },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  ...(verification ? { verification } : {}),
};

export const viewport: Viewport = { themeColor: "#09090B", colorScheme: "dark" };

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/icon.svg"),
  sameAs: Object.values(SITE.socials),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }} />
        <AuthProvider>
          <CartProvider>
            <AudioPlayerProvider>
              <Header />
              <main className="w-full flex-1 pt-24 sm:pt-28">{children}</main>
              <Footer />
              <PlayerBar />
              <CartDrawer />
            </AudioPlayerProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BagProvider } from "@/context/BagContext";
import { Navbar } from "@/components/Navbar";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Galderi | Haute-Couture Botanical Skincare",
    template: "%s | Galderi",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Galderi",
    "luxury skincare",
    "botanical serum",
    "barrier cream",
    "French skincare maison",
    "clean clinical skincare",
  ],
  authors: [{ name: SITE_CONFIG.legalName }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "Galderi | Haute-Couture Botanical Skincare",
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/hero-atelier.jpg",
        width: 1408,
        height: 768,
        alt: "Maison Galderi haute-couture botanical skincare vessels on travertine stone",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galderi | Haute-Couture Botanical Skincare",
    description: SITE_CONFIG.description,
    images: ["/images/hero-atelier.jpg"],
  },
  alternates: {
    canonical: SITE_CONFIG.url,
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
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/galderi-logo-raw.svg`,
    email: SITE_CONFIG.email,
    sameAs: [SITE_CONFIG.instagram],
    description: SITE_CONFIG.description,
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-alabaster text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <BagProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BagDrawer />
        </BagProvider>
      </body>
    </html>
  );
}

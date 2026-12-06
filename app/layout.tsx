import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Internet Rumah XL HOME Garut | Fiber & WiFi Lite - GarutNet",
    template: "%s | GarutNet",
  },
  description:
    "Cari internet rumah XL HOME di Garut? Lihat paket fiber, XL HOME Lite dan internet bisnis. Cek ketersediaan jaringan melalui GarutNet.web.id.",
  keywords: [
    "internet garut",
    "wifi garut",
    "xl home garut",
    "paket internet garut",
    "internet fiber garut",
    "xl home lite",
    "garutnet",
  ],
  openGraph: {
    title: "GarutNet — Garut Makin Nyambung",
    description:
      "Pusat informasi internet rumah XL HOME untuk masyarakat Kabupaten Garut: paket Fiber, Lite, BIZ, dan bantuan cek ketersediaan jaringan.",
    images: ["/brand/og.png"],
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c1a33",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GarutNet",
  url: SITE.url,
  logo: `${SITE.url}/brand/garutnet-logo-dark.svg`,
  description: SITE.description,
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Kabupaten Garut, Jawa Barat",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${SITE.waNumber}`,
    availableLanguage: ["Indonesian", "Sundanese"],
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "GarutNet",
  url: SITE.url,
  inLanguage: "id-ID",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-white text-navy-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}

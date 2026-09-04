import { Cormorant_Garamond, Outfit } from "next/font/google";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { getPublicContact } from "@/lib/cms";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Hotel & Resort in Baliwag, Bulacan`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: site.legalName,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_PH",
    type: "website",
    images: [{ url: "/images/logo.png", alt: site.name }],
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const contact = await getPublicContact();
  const hotelJsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: site.legalName,
    description: site.description,
    url: site.url,
    logo: `${site.url}/images/logo.png`,
    telephone: contact.globeHref.replace("tel:", ""),
    email: contact.roomsEmail,
    founder: site.founders.couple,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: "Baliwag",
      addressRegion: "Bulacan",
      addressCountry: "PH",
    },
    sameAs: [site.social.facebook, site.social.instagram],
  };

  return (
    <html lang="en" className={`${display.variable} ${sans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ivory font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

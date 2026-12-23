import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { COMPANY } from "@/data/company";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SMR DuctoCraft | HVAC Duct Manufacturing & Sheet Metal Fabrication — Mumbai",
  description:
    "With over 45 years of industry experience, SMR DuctoCraft delivers precision-engineered HVAC ducting, sheet metal fabrication, air distribution components, and on-site installation for commercial and industrial projects.",
  keywords: [
    "SMR DuctoCraft",
    "HVAC duct manufacturing Mumbai",
    "TDC duct",
    "round duct",
    "capsule duct",
    "sheet metal fabrication",
    "fire dampers",
    "air diffusers",
    "kitchen hoods",
    "HVAC contractors Mumbai",
  ],
  openGraph: {
    title: "SMR DuctoCraft — Trust the Experts.",
    description:
      "Over 45 years of HVAC duct manufacturing, custom sheet metal fabrication, ventilation components, and on-site execution.",
    url: "https://www.ductocraft.com",
    siteName: "SMR DuctoCraft",
    locale: "en_IN",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.name,
  slogan: COMPANY.tagline,
  url: "https://www.ductocraft.com",
  email: COMPANY.email,
  telephone: COMPANY.phones[0].raw,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 23, Janata Timber Market, P. L. Lokhande Road, Gautam Nagar, Govandi",
    addressLocality: "Mumbai",
    postalCode: "400043",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-alabaster text-ink antialiased pb-16 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

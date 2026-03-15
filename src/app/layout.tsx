import type { Metadata } from "next";
import { Poppins, Oswald, Inter } from "next/font/google";
import "./globals.css";
import { env } from "@/config/env";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default:
      "Standard Interior Pvt. Ltd — Interior & Exterior Solutions, Nepal",
    template: "%s | Standard Interior Pvt. Ltd",
  },
  description:
    "Standard Interior Pvt. Ltd is your trusted partner for quality interior and exterior solutions in Nepal. We offer false ceiling, flooring, furniture, lighting, landscape, Vaastu consultation, and more.",
  keywords: [
    "standard interior",
    "interior design Nepal",
    "interior designer Lalitpur",
    "interior designer Kathmandu",
    "interior designer Bhaktapur",
    "false ceiling Nepal",
    "furniture Nepal",
    "exterior design Nepal",
    "Vaastu consultation Nepal",
    "Standard Interior Pvt Ltd",
    "interior company Kathmandu",
    "flooring Nepal",
    "commercial interior Nepal",
  ],
  authors: [{ name: "Standard Interior Pvt. Ltd" }],
  creator: "Standard Interior Pvt. Ltd",
  publisher: "Standard Interior Pvt. Ltd",
  openGraph: {
    title: "Standard Interior Pvt. Ltd — Interior & Exterior Solutions, Nepal",
    description:
      "Transforming spaces with creative interior and exterior design solutions across Nepal. False ceiling, flooring, furniture, lighting, landscape & more.",
    url: env.siteUrl,
    siteName: "Standard Interior Pvt. Ltd",
    locale: "en_NP",
    type: "website",
    images: [
      {
        url: `${env.siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Standard Interior Pvt. Ltd",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Standard Interior Pvt. Ltd — Interior & Exterior Solutions, Nepal",
    description:
      "Your trusted partner for quality interior and exterior solutions in Nepal.",
    images: [`${env.siteUrl}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Standard Interior Pvt. Ltd",
  url: env.siteUrl,
  logo: `${env.siteUrl}/logo.png`,
  image: `${env.siteUrl}/og-image.jpg`,
  description:
    "Your trusted partner for quality interior and exterior solutions in Nepal.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Harisidhhi-28",
    addressLocality: "Lalitpur",
    addressCountry: "NP",
  },
  telephone: ["+977-9840580045", "+977-9851185440"],
  email: "standardinterior02@gmail.com",
  areaServed: "NP",
  availableLanguage: ["English", "Nepali"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+977-9840580045",
      contactType: "customer service",
      areaServed: "NP",
      availableLanguage: ["English", "Nepali"],
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interior & Exterior Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "False Ceiling" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Wall Treatment" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Flooring" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Furniture & Handicraft" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Lighting" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Landscape" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Vaastu Consultation" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Wood Carving" },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Glass Works, Fiber & Aluminium",
        },
      },
    ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body
        className={`${poppins.variable} ${inter.variable} ${oswald.variable} antialiased `}
      >
        <div className="content-grid">{children}</div>
      </body>
    </html>
  );
}

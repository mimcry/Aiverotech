import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteDescription, siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const title = "AiveroTech | AI Agents & Automation Studio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | AiveroTech",
  },
  description: siteDescription,
  applicationName: "AiveroTech",
  authors: [{ name: "AiveroTech", url: siteUrl }],
  creator: "AiveroTech",
  publisher: "AiveroTech",
  category: "Technology",
  alternates: {
    canonical: siteUrl,
  },
  // The share image comes from opengraph-image.tsx.
  openGraph: {
    title,
    description: siteDescription,
    url: siteUrl,
    siteName: "AiveroTech",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescription,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationId = `${siteUrl}/#organization`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "AiveroTech",
      alternateName: ["Aivero Tech", "aiverotech.com"],
      url: `${siteUrl}/`,
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "AiveroTech",
      alternateName: "Aivero Tech",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/logo.png`,
      description: siteDescription,
      disambiguatingDescription:
        "Software and AI automation studio based in Kathmandu, Nepal, at aiverotech.com. Not connected to Aivero AS, a 3D vision company in Norway.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      areaServed: ["United States", "Nepal", "Worldwide"],
      knowsAbout: [
        "AI agents",
        "AI chatbots",
        "AI phone receptionists",
        "n8n workflow automation",
        "Web development",
        "Mobile app development",
      ],
      sameAs: [
        "https://www.linkedin.com/company/aiverotech/",
        "https://www.facebook.com/aiverotechnp",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

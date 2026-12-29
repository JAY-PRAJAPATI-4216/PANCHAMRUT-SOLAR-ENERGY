import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileStickyBar from "@/components/MobileStickyBar";
import JsonLd from "@/components/JsonLd";
import { companyInfo } from "@/data/siteData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const BASE_URL = "https://panchamrutsolarenergy.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Panchamrut Solar Energy | Rooftop Solar EPC in Anand, Gujarat",
    template: "%s | Panchamrut Solar Energy",
  },
  description:
    "GEDA registered rooftop solar EPC in Anand, Gujarat providing residential, commercial, industrial, and institutional solar installations with PM Surya Ghar subsidy & MGVCL net-metering.",
  keywords: [
    "solar panel installation Anand",
    "rooftop solar Gujarat",
    "Panchamrut Solar Energy",
    "PM Surya Ghar subsidy Anand",
    "commercial solar EPC Gujarat",
    "industrial solar Vitthal Udyognagar",
    "MGVCL net metering solar",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: companyInfo.name,
    title: "Panchamrut Solar Energy | Rooftop Solar EPC in Anand, Gujarat",
    description:
      "Turnkey rooftop solar solutions for homes, businesses, GIDC factories, and hospitals in Anand and Central Gujarat.",
    images: [
      {
        url: "/images/projects/commercial-solar.jpg",
        width: 1200,
        height: 675,
        alt: "Panchamrut Solar Energy Rooftop Installation in Anand, Gujarat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Panchamrut Solar Energy | Rooftop Solar EPC in Anand, Gujarat",
    description:
      "Turnkey rooftop solar solutions for homes, businesses, and industries across Anand, Gujarat.",
    images: ["/images/projects/commercial-solar.jpg"],
  },
  icons: {
    icon: "/images/brand-logo.webp",
    shortcut: "/images/brand-logo.webp",
    apple: "/images/brand-logo.webp",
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

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/#localbusiness`,
  name: companyInfo.name,
  url: BASE_URL,
  logo: `${BASE_URL}/images/brand-logo.webp`,
  image: `${BASE_URL}/images/projects/commercial-solar.jpg`,
  email: companyInfo.email,
  telephone: companyInfo.phonePrimary,
  address: {
    "@type": "PostalAddress",
    streetAddress: "203, Mangoni Complex, Opp. Bhavnath Mahadev Mandir, 100 Feet Road",
    addressLocality: "Anand",
    addressRegion: "Gujarat",
    postalCode: "388001",
    addressCountry: "IN",
  },
  areaServed: companyInfo.serviceAreas.map((area) => ({
    "@type": "Place",
    name: `${area}, Gujarat`,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "18:30",
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: BASE_URL,
  name: companyInfo.name,
  publisher: { "@id": `${BASE_URL}/#localbusiness` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton variant="floating" className="hidden md:flex" />
        <MobileStickyBar />
      </body>
    </html>
  );
}

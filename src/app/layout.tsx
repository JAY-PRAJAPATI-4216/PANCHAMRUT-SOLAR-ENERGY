import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileStickyBar from "@/components/MobileStickyBar";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: "Panchamrut Solar Energy | Solar Solutions in Anand, Gujarat",
  description: "Panchamrut Solar Energy provides rooftop solar solutions for residential, commercial, industrial and institutional requirements in Anand, Gujarat.",
  icons: {
    icon: "/images/brand-logo.webp",
    shortcut: "/images/brand-logo.webp",
    apple: "/images/brand-logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton variant="floating" className="hidden md:flex" />
        <MobileStickyBar />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Libre_Baskerville, Karla } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/lib/config";
import "./globals.css";

const display = Libre_Baskerville({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const body = Karla({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} by ${SITE.founder} | Custom Paintings, Murals & Resin Art`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Explore customized paintings, wall murals, resin art, personalized gifts, designer rangoli, and creative celebration services by Roshani Sahu at Art Planet.",
  openGraph: {
    title: `${SITE.name} by ${SITE.founder}`,
    description:
      "Custom paintings, murals, resin art, designer rangoli, and celebration creativity — InBidz Partners.",
    type: "website",
    images: [{ url: "/assets/logo-art-planet.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} by ${SITE.founder}`,
    description:
      "Custom paintings, murals, resin art, and celebration creativity by Roshani Sahu.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton variant="floating" />
      </body>
    </html>
  );
}

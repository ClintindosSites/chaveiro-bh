import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";

import "./globals.css";
import { company } from "@/data/company";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsappFloat";
// ==========================================
// TIPOGRAFIA
// ==========================================

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// ==========================================
// SEO
// ==========================================

export const metadata: Metadata = {
  metadataBase: company.website ? new URL(company.website) : undefined,

  title: {
    default: "Chaveiro em Belo Horizonte | Chaveiro Serra BH",
    template: "%s | Chaveiro Serra BH",
  },

  description:
    "Procurando um chaveiro em Belo Horizonte? Cópias de chaves, chaves de carro, amolação de alicates e atendimento a domicílio. Loja no bairro Serra, BH.",

  applicationName: company.name,

  authors: [
    {
      name: company.name,
    },
  ],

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

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: company.name,

    title: "Chaveiro em Belo Horizonte | Chaveiro Serra BH",

    description:
      "Serviços de chaveiro na loja e a domicílio em Belo Horizonte. Conheça nossas soluções.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Chaveiro em Belo Horizonte",
    description: company.description,
  },

  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body
        className={`
          ${inter.variable}
          ${poppins.variable}
          antialiased
        `}
      >
        {" "}
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

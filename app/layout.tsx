import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Sellos Personalizados — Auto-entintables, hechos en Ecuador",
    template: "%s · Sellos Personalizados",
  },
  description:
    "Sellos personalizados para médicos, abogados, docentes, empresas y emprendedores. Tecnología auto-entintable única en Ecuador.",
  keywords: [
    "sellos personalizados",
    "sellos auto-entintables",
    "sellos médicos Ecuador",
    "sellos abogados",
    "sellos kawaii",
    "sellos empresariales",
  ],
  openGraph: {
    type: "website",
    locale: "es_EC",
    siteName: "Sellos Personalizados",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-EC"
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans">{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MECHMASTER GD&T - Mechanical Engineering Knowledge Hub",
    template: "%s | MECHMASTER GD&T",
  },
  description:
    "Premium learning platform for GD&T, mechanical engineering, manufacturing, metrology, and CAD. Master Geometric Dimensioning & Tolerancing with interactive tools, calculators, and expert content.",
  keywords: [
    "GD&T",
    "Geometric Dimensioning and Tolerancing",
    "ASME Y14.5",
    "ISO GPS",
    "mechanical engineering",
    "manufacturing",
    "metrology",
    "tolerance",
    "engineering drawings",
    "CAD",
    "CNC",
    "quality engineering",
  ],
  authors: [{ name: "MECHMASTER" }],
  creator: "MECHMASTER",
  publisher: "MECHMASTER",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mechmaster-gdt.web.app",
    siteName: "MECHMASTER GD&T",
    title: "MECHMASTER GD&T - Mechanical Engineering Knowledge Hub",
    description:
      "Master GD&T and mechanical engineering with interactive learning, calculators, and professional tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MECHMASTER GD&T",
    description: "Premium Mechanical Engineering Learning Platform",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

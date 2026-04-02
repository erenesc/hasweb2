import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Digital Atelier | Modern Hasarlı Araç Platformu",
  description:
    "Hasarlı aracınızı en iyi fiyatla satın. Şeffaf ve hızlı otomotiv çözümleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} scroll-smooth antialiased`}
    >
      <body
        className={`${inter.className} flex min-h-full flex-col bg-background text-lg text-on-surface selection:bg-primary/20 selection:text-primary`}
      >
        <Navbar />
        <main className="flex min-h-0 flex-1 flex-col pt-20 md:pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

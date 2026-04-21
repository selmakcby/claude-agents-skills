import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DriveEasy — Türkiye'nin En Güvenilir Araç Kiralama Hizmeti",
  description:
    "Türkiye genelinde 50+ lokasyon, 1000+ araç seçeneği, 7/24 müşteri desteği ile güvenilir araç kiralama.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

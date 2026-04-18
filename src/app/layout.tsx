import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Loader } from "@/components/Loader";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Misha Clinic — Klinik Kecantikan & Kesehatan Kulit",
  description:
    "Klinik dermatologi dan estetika terpercaya. Konsultasi dokter spesialis kulit, laser treatment, acne therapy, anti-aging, dan lebih banyak lagi.",
  keywords: [
    "klinik kulit",
    "dermatologi",
    "jerawat",
    "laser",
    "anti aging",
    "klinik kecantikan",
    "misha",
  ],
  openGraph: {
    title: "Misha Clinic",
    description: "Klinik kecantikan & kesehatan kulit terpercaya",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={outfit.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <Loader />
        {children}
      </body>
    </html>
  );
}

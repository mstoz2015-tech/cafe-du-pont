import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Café du Pont — Restaurant-bar cosy à Vianden | Terrasse sur l'Our",
  description:
    "Le bar-restaurant le plus cosy du Luxembourg. Cuisine régionale et spécialités néerlandaises au cœur de Vianden. Terrasse avec vue sur l'Our.",
  keywords: ["Café du Pont", "Vianden", "restaurant Vianden", "terrasse Our", "cuisine luxembourgeoise", "bar cosy Luxembourg"],
  openGraph: {
    title: "Café du Pont — Vianden",
    description: "The cosiest bar-restaurant in Luxembourg. Terrasse avec vue sur l'Our.",
    url: "https://cafedupont.lu",
    locale: "fr_LU",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${playfair.variable} antialiased bg-stone-50 text-stone-900`}>
        {children}
      </body>
    </html>
  );
}

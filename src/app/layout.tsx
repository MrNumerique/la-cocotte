import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "La Cocotte — Tiers-lieu numérique à Bohain-en-Vermandois",
  description:
    "Espace de coworking, FabLab et ateliers numériques au cœur du Pays du Vermandois. Porté par l'association AVES — En Terre Connectée.",
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <html lang="fr" className={`${geist.variable} h-full antialiased`}>
    <body className="min-h-full flex flex-col">{children}</body>
  </html>
);

export default RootLayout;

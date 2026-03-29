import type { Metadata, Viewport } from "next";
import { Nunito, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import { AdminToaster } from "@/components/dashboard/admin-toaster";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "BabyChic Admin — Tableau de bord eCommerce",
  description:
    "Tableau de bord d'administration pour la gestion de votre boutique de vêtements bébé premium.",
  authors: [{ name: "BabyChic" }],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fce7f3" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1b2e" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${nunito.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <AdminToaster />
        <Analytics />
      </body>
    </html>
  );
}

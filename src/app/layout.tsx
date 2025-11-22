import "@/app/globals.css";
import { Playfair_Display, Inter } from "next/font/google";
import type { Metadata } from "next";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "GRUPO MAYIN | MAYIN EXPRESS",
  description:
    "MAYIN EXPRESS es el servicio de entregas 24/7 de GRUPO MAYIN en Zaragoza, Puebla y municipios cercanos. Tu aliado local para comprar y recibir lo que necesitas."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className={`${playfair.variable} ${inter.variable} bg-mayinLight text-mayinDark antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

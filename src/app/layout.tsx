import type { Metadata } from "next";
import "./globals.css";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  title: "Soluciones SYC | Seguridad y Confianza para tu Equipo",
  description:
    "Líderes en uniformes corporativos, industriales, médicos y gastronómicos en Chile. Diseño personalizado, bordado, estampado y despacho nacional.",
  keywords:
    "uniformes corporativos Chile, uniformes industriales, uniformes médicos, uniformes seguridad, bordado estampado, Soluciones SYC",
  openGraph: {
    title: "Soluciones SYC | Seguridad y Confianza",
    description: "Uniformes que transmiten identidad y compromiso en todo Chile.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}

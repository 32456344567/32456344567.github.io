import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ing. Angelo Apolo · Ingeniero Químico · Procesos Industriales, Datos & Gemelos Digitales",
  description: "Portafolio oficial del Ing. Químico Angelo Apolo. Optimización de procesos industriales, Gemelos Digitales, Lean Six Sigma y analítica de datos en planta.",
  keywords: [
    "Ingeniero Químico",
    "Procesos Industriales",
    "PTAR",
    "Lean Six Sigma",
    "Gemelos Digitales",
    "Power BI",
    "Python",
    "SAP PM",
    "Guayaquil Ecuador",
  ],
  authors: [{ name: "Angelo Omar Apolo Chamba" }],
  icons: {
    icon: "/assets/img/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F4F7FA] text-[#0F1E36] font-sans selection:bg-[#0F1E36] selection:text-white antialiased bg-grid-editorial">
        <Analytics />
        {children}
      </body>
    </html>
  );
}

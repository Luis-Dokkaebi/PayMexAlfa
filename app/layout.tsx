import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: "Pay Mex Alfa · Infraestructura cuantitativa bare-metal para BitInvestment",
  description:
    "13 motores cuantitativos de ultra-baja latencia (Rust + C++). Licenciamiento API, cuentas gestionadas Zero-Custody y Spin-Off B2B.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#07090c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import SmoothScroll from "@/src/components/motion/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const body = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const display = Space_Grotesk({ variable: "--font-space", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Reino Web — Estúdio digital independente",
  description:
    "Design e desenvolvimento de websites, lojas online e experiências digitais para empresas e marcas pessoais.",
  icons: { icon: "/brand/reino-web-logo.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" className={`${display.variable} ${body.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Archivo, Chivo_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const chivoMono = Chivo_Mono({
  variable: "--font-chivo-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "N7 — The new foundation of modern banking",
  description:
    "N7 is a cloud-based core banking, digital banking and open banking platform that powers modern financial institutions.",
  metadataBase: new URL("https://n7-landing.vercel.app"),
  openGraph: {
    title: "N7 — The new foundation of modern banking",
    description:
      "Cloud-based core banking, digital banking and open banking, by N7.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${chivoMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[var(--color-bg)] text-white">
        {children}
      </body>
    </html>
  );
}

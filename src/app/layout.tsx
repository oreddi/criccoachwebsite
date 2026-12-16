import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

const title = "CricCoach – Bat better than yesterday";
const description = "Film a cricket shot. CricCoach shows you what went well, the one thing to work on next, and how your batting changes over time. Coming soon to the App Store.";

export const metadata: Metadata = {
  metadataBase: new URL("https://criccoachwebsite.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "CricCoach", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}

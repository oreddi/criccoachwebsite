import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-text" });

export const metadata: Metadata = {
  title: "CricCoach · Batting feedback from one video",
  description:
    "Film one batting shot on your phone. CricCoach checks the key moments of your shot, scores each from 1 to 5 and tells you what to work on next. For cricketers of all ages and their coaches.",
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
};
export const viewport: Viewport = { themeColor: "#FBFBFA", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}

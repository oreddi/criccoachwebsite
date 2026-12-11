import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-text" });

const title = "CricCoach – Cricket Batting Analysis, Moment by Moment";
const description = "Film one cricket batting shot and explore eight key moments with photos, scores, tips and coach feedback. Coming soon to iPhone.";

export const metadata: Metadata = {
  metadataBase: new URL("https://criccoachwebsite.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "CricCoach", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#0B1F1A", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}

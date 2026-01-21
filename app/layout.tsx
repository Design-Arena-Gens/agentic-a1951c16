import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "NovaPulse AI | Your Synthetic Influencer Powerhouse",
  description:
    "Launch NovaPulse, the AI influencer that crafts authentic content, engages audiences, and grows your brand 24/7.",
  openGraph: {
    title: "Meet NovaPulse AI Influencer",
    description:
      "Build, customize, and deploy an AI influencer with cinematic visuals, engaging scripts, and consistent brand alignment.",
    url: "https://agentic-a1951c16.vercel.app",
    siteName: "NovaPulse AI",
    images: [
      {
        url: "https://storage.googleapis.com/agent-assets/novapulse-og.png",
        width: 1200,
        height: 630,
        alt: "NovaPulse AI Influencer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@NovaPulseAI",
    creator: "@NovaPulseAI",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}

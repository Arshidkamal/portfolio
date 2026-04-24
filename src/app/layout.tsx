import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arshid Kamal | Data Analyst & Musician",
  description: "Portfolio of Arshid Kamal: Data Analytics Enthusiast, ML Engineer, and Audio Producer based in Kerala, India.",
};

import { Cursor } from "@/components/Cursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#030303] text-foreground selection:bg-cyan-400 selection:text-black">
        <Cursor />
        {children}
      </body>
    </html>
  );
}

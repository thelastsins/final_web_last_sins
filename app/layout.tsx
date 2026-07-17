import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Inter,
  Changa,
  Black_Ops_One,
  Galindo,
  Playfair_Display,
  Satisfy,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const changa = Changa({
  subsets: ["latin"],
  variable: "--font-changa",
});

const blackOps = Black_Ops_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-blackops",
});

const galindo = Galindo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-galindo",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const satisfy = Satisfy({
weight: "400",
subsets: ["latin"],
variable: "--font-satisfy",
});

export const metadata: Metadata = {
  title: "The Last Sins",
  description: "Official Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${blackOps.variable} ${cormorant.variable} ${galindo.variable} ${playfair.variable} ${satisfy.variable}`}
        >
        {children}
      </body>
    </html>
  );
}



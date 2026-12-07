import type { Metadata } from "next";
import {
  Anton,
  Instrument_Serif,
  Space_Grotesk,
  JetBrains_Mono,
  Shippori_Mincho,
} from "next/font/google";
import "./globals.css";
import { DarkroomProvider } from "@/components/DarkroomProvider";
import { DarkroomPreloader } from "@/components/DarkroomPreloader";
import { DarkroomEasterEggs } from "@/components/DarkroomEasterEggs";
import { DarkroomFX } from "@/components/DarkroomFX";
import { DarkroomAtmosphere } from "@/components/DarkroomAtmosphere";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PORTFOLIO } from "@/data/portfolio";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const shipporiMincho = Shippori_Mincho({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-shippori-mincho",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO.brand.name} — ${PORTFOLIO.brand.role}`,
  description: PORTFOLIO.brand.heroBlurb,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="crimson"
      data-motion="on"
      className={`${anton.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${shipporiMincho.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <DarkroomProvider>
          <DarkroomPreloader />
          <DarkroomEasterEggs />
          <SmoothScroll />
          <DarkroomAtmosphere />
          <div className="film-grain" aria-hidden="true" />
          <DarkroomFX />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </DarkroomProvider>
      </body>
    </html>
  );
}

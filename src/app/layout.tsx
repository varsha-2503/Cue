import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif } from "next/font/google";
import Nav from "../components/Nav";
import "./globals.css";
import "./theme.css";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Cue | Release copy for songs and films",
  description: "YouTube titles, descriptions and hashtags for your next song or film.",
};
export const viewport: Viewport = { themeColor: "#FFF7EA" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <div className="glow" aria-hidden />
        <Nav />
        {children}
        <footer className="foot">Cue. Made for people who release songs and films.</footer>
      </body>
    </html>
  );
}

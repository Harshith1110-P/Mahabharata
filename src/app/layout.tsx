import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import "./components.css";
import "./home.css";
import "./pages.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["400", "600", "700", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mahabharat Universe — The Epic Encyclopedia",
    template: "%s | Mahabharat Universe",
  },
  description:
    "Explore the world of Mahabharata — characters, kingdoms, weapons, the Bhagavad Gita, the Kurukshetra war, and the Kuru dynasty family tree.",
  keywords: [
    "Mahabharata",
    "Mahabharat",
    "Bhagavad Gita",
    "Kurukshetra",
    "Pandavas",
    "Kauravas",
    "Hindu epic",
    "Arjuna",
    "Krishna",
    "Bhishma",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Mahabharat Universe — The Epic Encyclopedia",
    description:
      "The most immersive digital encyclopedia of the Mahabharata — explore characters, kingdoms, weapons, and sacred wisdom.",
    siteName: "Mahabharat Universe",
  },
};

export const viewport = {
  themeColor: "#0a0d1a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

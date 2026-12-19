import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbars from "./components/ui/navbars/Navbars";
import SmoothScroll from "./components/animations/SmoothScroll";
import Footer from "./components/ui/footer/footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "Restaurant Bali | Discover the Best Dining Experiences",
  },
  description:
    "Discover the best restaurants, cafes, and culinary experiences across Bali. Explore dining destinations, local cuisine, and hidden gems throughout the island",
  keywords: [
    "Restaurant Bali",
    "Best Restaurants in Bali",
    "Bali Dining",
    "Bali Food Guide",
    "Bali Cafe",
    "Culinary Experiences Bali",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white font-sans text-zinc-950 antialiased">
        <SmoothScroll>
          <Navbars />
          {children}
           <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
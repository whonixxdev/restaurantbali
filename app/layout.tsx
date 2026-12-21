import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Poppins } from "next/font/google";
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

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins-next",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://discoverbalidining.my.id"),
  title: {
    default: "Restaurant Bali | Discover the Best Dining Experiences",
    template: "%s | Bali Dining Guide",
  },
  description:
    "Discover the best restaurants, cafes, and culinary experiences across Bali. Explore dining destinations, local cuisine, and hidden gems throughout the island",
  keywords: [
    "Restaurant Bali",
    "Best Restaurants in Bali",
    "Bali Dining",
    "Bali Food Guide",
    "Culinary Experiences Bali",
    "Ubud Restaurants",
    "Seminyak Dining",
    "Jimbaran Seafood",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://discoverbalidining.my.id",
    siteName: "Bali Dining Guide",
    title: "Restaurant Bali | Discover the Best Dining Experiences",
    description:
      "Discover the best restaurants, cafes, and culinary experiences across Bali. Explore dining destinations, local cuisine, and hidden gems throughout the island",
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Bali | Discover the Best Dining Experiences",
    description:
      "Discover the best restaurants, cafes, and culinary experiences across Bali. Explore dining destinations, local cuisine, and hidden gems throughout the island",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
import type { Metadata } from "next";
import { 
  Inter, 
  Space_Grotesk, 
  Hanken_Grotesk, 
  Schibsted_Grotesk, 
  DM_Sans 
} from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";

// 1. Inter
const inter = Inter({ subsets: ["latin"], fallback: ["sans-serif"] });

// 2. Space Grotesk
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], fallback: ["sans-serif"] });

// 3. Hanken Grotesk
const hankenGrotesk = Hanken_Grotesk({ subsets: ["latin"], fallback: ["sans-serif"] });

// 4. Schibsted Grotesk
const schibstedGrotesk = Schibsted_Grotesk({ subsets: ["latin"], fallback: ["sans-serif"] });

// 5. DM Sans
const dmSans = DM_Sans({ subsets: ["latin"], fallback: ["sans-serif"] });

// ============================================================================
// HOW TO TEST FONTS:
// Simply comment out the current `activeFont` and uncomment the one you want!
// ============================================================================

// const activeFont = inter;                 // <-- Currently using Inter
// const activeFont = spaceGrotesk;       // <-- Uncomment to use Space Grotesk
const activeFont = hankenGrotesk;      // <-- Uncomment to use Hanken Grotesk
// const activeFont = schibstedGrotesk;   // <-- Uncomment to use Schibsted Grotesk
// const activeFont = dmSans;             // <-- Uncomment to use DM Sans


export const metadata: Metadata = {
  title: "Vilasta – Luxury Real Estate",
  description:
    "Vilasta is a premium real estate platform connecting discerning buyers with exceptional properties and world-class real estate education through Vilasta Academy.",
  icons: {
    icon: "/Logo/Vilasta.png",
    apple: "/Logo/Vilasta.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      {/* We apply the selected activeFont's className to the body so the whole site inherits it */}
      <body className={`min-h-full antialiased ${activeFont.className}`}>
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}

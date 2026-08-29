import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Zivara | Premium Gold & Diamond Jewellery – Chh. Sambhajinagar",
  description:
    "Explore Zivara's exquisite collections of BIS Hallmarked gold and IGI certified diamond jewellery. Necklaces, rings, earrings, bangles & more. Visit our store on Jalna Road, Chh. Sambhajinagar.",
  openGraph: {
    title: "Zivara | Premium Gold & Diamond Jewellery",
    description:
      "Handcrafted gold & diamond jewellery from Zivara – Chh. Sambhajinagar's finest luxury jewellery destination.",
    type: "website",
    locale: "en_IN",
  },
};

import AuthProvider from "@/components/providers/AuthProvider";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf6ee] text-[#171717] font-sans selection:bg-[#c5a059] selection:text-white">
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

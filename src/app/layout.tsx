import type { Metadata } from "next";
import { Inter, Montserrat, Noto_Sans_Arabic, Poppins } from "next/font/google";
import "./globals.css";

// Design-system families: Montserrat (headings), Poppins (lead text), Inter (UI/body),
// Noto Sans Arabic as the Arabic fallback.
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-poppins" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const arabic = Noto_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600", "700"], variable: "--font-arabic" });

export const metadata: Metadata = {
  title: "Bayt Logistics",
  description: "Freight forwarding from China to Kuwait & the UAE (demo).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${montserrat.variable} ${poppins.variable} ${inter.variable} ${arabic.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

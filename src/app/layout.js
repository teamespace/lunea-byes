import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";
import LenisSmoothScroll from "@/components/SmoothScroll/Lenis";

const rumelaz = localFont({
  variable: "--font-rumelaz",
  src: [
    { path: "../../public/fonts/RumelazGekinsa-Regular.woff", weight: "400", style: "normal" },
    { path: "../../public/fonts/RumelazGekinsa-Italic.woff", weight: "400", style: "italic" },
  ],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Abstract Cards",
  description: "Smooth, interactive web animations with abstract cards",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${rumelaz.variable} ${inter.variable} h-full antialiased`}
    >
      <LenisSmoothScroll />
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

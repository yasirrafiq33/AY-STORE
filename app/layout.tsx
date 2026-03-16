import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "AY Crockery — Pakistan's Premium Crockery Brand",
  description:
    "Premium crockery for homes, restaurants & events across Pakistan. Retail & wholesale. COD available via TCS & Leopards.",
  keywords: "crockery, dinner sets, tea sets, glassware, Pakistan, wholesale, retail",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

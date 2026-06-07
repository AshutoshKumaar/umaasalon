import type { Metadata } from "next";
import { Mooli } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const mooli = Mooli({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-mooli",
});

export const metadata: Metadata = {
  title: "U & MAA Beauty Parlour | Luxury Salon & Mehendi Classes in Katihar",
  description: "Premium beauty parlour in Katihar, Bihar. Offering luxury bridal makeup, party makeup, hairstyling, O3+ skin care facials, and certified professional mehendi training classes. Book an appointment today!",
  keywords: [
    "U and MAA Beauty Parlour",
    "U & MAA Katihar",
    "Best beauty parlour in Katihar",
    "Bridal makeup in Katihar",
    "Mehendi training classes in Katihar",
    "Henna classes Bihar",
    "Salon in Durgasthan Colony",
    "Women owned salon Katihar",
  ].join(", "),
  openGraph: {
    title: "U & MAA Beauty Parlour | Luxury Salon in Katihar, Bihar",
    description: "Premium bridal makeup, skin care facials, and professional mehendi certification classes in Katihar.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${mooli.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

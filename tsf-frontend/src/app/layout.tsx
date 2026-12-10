import type { Metadata } from "next";
import { Poppins, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/layout/language-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyMobileBar } from "@/components/layout/sticky-mobile-bar";
import { ToastProvider } from "@/components/ui/toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tarannum Saeed Foundation — Karachi's Dignity-to-Earning Trust",
  description:
    "Karachi's dignity-to-earning trust — we feed today, we pay the fee tomorrow, we teach the skill that pays next month. Track every rupee with proof.",
  metadataBase: new URL("https://tarannumsaeedfoundation.org"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tarannum Saeed Foundation",
    description:
      "Karachi's transparent welfare trust for Dastarkhwan, Ration, Taleem, and Hunar programmes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider defaultLanguage="en">
      <ToastProvider>
        <html
          lang="en"
          dir="ltr"
          className={`${poppins.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full`}
        >
          <body className="min-h-full flex flex-col antialiased bg-white text-gray-800 selection:bg-navy-800 selection:text-white">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <StickyMobileBar />
          </body>
        </html>
      </ToastProvider>
    </LanguageProvider>
  );
}

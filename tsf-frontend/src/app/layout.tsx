import type { Metadata, Viewport } from "next";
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

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://tarannumsaeedfoundation.org";
}

const SITE_URL = resolveSiteUrl();
const SITE_TITLE = "Tarannum Saeed Foundation — Karachi's Dignity-to-Earning Trust";
const SITE_DESCRIPTION =
  "Feed Today. Educate Tomorrow. Build Skills That Earn for Life. Daily Dastarkhwan meals, monthly family rations, direct university fee payments, and Hunar skill training across Karachi — track every rupee with proof.";

export const viewport: Viewport = {
  themeColor: "#0A2540",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Tarannum Saeed Foundation",
  title: {
    default: SITE_TITLE,
    template: "%s | Tarannum Saeed Foundation",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Tarannum Saeed Foundation",
    "TSF Karachi",
    "Karachi charity",
    "Zakat Pakistan",
    "Dastarkhwan Karachi",
    "Ration donation Karachi",
    "Sponsor a family Pakistan",
    "Taleem scholarships",
    "Hunar vocational training",
    "Transparent welfare trust Pakistan",
  ],
  authors: [{ name: "Tarannum Saeed Foundation" }],
  creator: "Tarannum Saeed Foundation",
  publisher: "Tarannum Saeed Foundation",
  category: "Nonprofit & Welfare Trust",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/images/logo/TSF-LOGO.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/icon.png"],
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "/",
    siteName: "Tarannum Saeed Foundation",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/og-share.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Tarannum Saeed Foundation — Feed Today. Educate Tomorrow. Build Skills That Earn for Life.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@TSF_Karachi",
    creator: "@TSF_Karachi",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/og-share.jpg",
        alt: "Tarannum Saeed Foundation — Karachi's Dignity-to-Earning Trust",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Tarannum Saeed Foundation",
  alternateName: "TSF",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo/TSF-LOGO.png`,
  image: `${SITE_URL}/images/og-share.jpg`,
  description: SITE_DESCRIPTION,
  founder: {
    "@type": "Person",
    name: "Najam Saeed",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "A-25, Bahadurabad Chowrangi",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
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
          <head>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
            />
          </head>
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

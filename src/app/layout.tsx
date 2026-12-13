import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Oswald,
  Geist_Mono,
  Zain,
} from "next/font/google";
import { LanguageProvider } from "@/components/language-provider";
import { SiteDataProvider } from "@/components/site-data-provider";
import { ACADEMY_INFO } from "@/data/academy";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const zain = Zain({
  variable: "--font-zain",
  subsets: ["arabic", "latin"],
  weight: ["400", "700", "800", "900"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ufa-website-liard.vercel.app";

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UFA Academy | Ultimate Fight Academy Egypt — Unleash Your Warrior",
    template: "%s | UFA Academy Egypt",
  },
  description:
    "Ultimate Fight Academy (UFA) at 6 of October City Club - Gate 7. Kids Martial Arts, MMA, Kickboxing, Boxing, Jiu-Jitsu, Wrestling & Ladies Training. Book your free trial: 01032858805.",
  keywords: [
    "UFA Academy",
    "Ultimate Fight Academy Egypt",
    "MMA 6 of October",
    "Kids Martial Arts Egypt",
    "Kickboxing 6 October",
    "Boxing Academy Egypt",
    "Brazilian Jiu-Jitsu Egypt",
    "Wrestling 6 October",
    "Ladies Self Defense Egypt",
    "أكاديمية UFA",
    "فنون قتالية 6 أكتوبر",
    "تدريب MMA للأطفال",
    "كيك بوكسينج 6 أكتوبر",
    "جوجيتسو مصر",
  ],
  authors: [{ name: "UFA Academy" }],
  creator: "UFA Academy",
  publisher: "Ultimate Fight Academy Egypt",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/ufa-logo.png",
    apple: "/images/ufa-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    url: SITE_URL,
    siteName: "UFA Academy",
    title: "UFA Academy | Ultimate Fight Academy Egypt",
    description:
      "Kids Martial Arts, MMA, Kickboxing, Boxing, Jiu-Jitsu, Wrestling & Ladies Training at 6 of October City Club - Gate 7.",
    images: [
      {
        url: "/images/ufa.jpg",
        width: 1200,
        height: 630,
        alt: "UFA Academy — Ultimate Fight Academy Egypt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UFA Academy | Ultimate Fight Academy Egypt",
    description:
      "Real combat sports training at 6 of October City Club - Gate 7. Book your free trial today.",
    images: ["/images/ufa.jpg"],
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

const LANG_INIT_SCRIPT = `(function(){try{var l=localStorage.getItem('ufa-lang');if(l==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl';}else{document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}})();`;

const ACADEMY_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: ACADEMY_INFO.fullName,
  alternateName: ACADEMY_INFO.nameAr,
  url: SITE_URL,
  logo: `${SITE_URL}/images/ufa-logo.png`,
  image: `${SITE_URL}/images/ufa.jpg`,
  telephone: ACADEMY_INFO.mobile,
  address: {
    "@type": "PostalAddress",
    streetAddress: "6 of October City Club - Gate 7",
    addressLocality: "6th of October City",
    addressRegion: "Giza",
    addressCountry: "EG",
  },
  openingHours: ["Sa-Th 10:00-22:30", "Fr 14:00-21:00"],
  sameAs: [ACADEMY_INFO.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${playfair.variable} ${plusJakarta.variable} ${oswald.variable} ${geistMono.variable} ${zain.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ACADEMY_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <LanguageProvider>
          <SiteDataProvider>{children}</SiteDataProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

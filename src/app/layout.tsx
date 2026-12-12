import type { Metadata } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Oswald,
  Geist_Mono,
  Zain,
} from "next/font/google";
import { LanguageProvider } from "@/components/language-provider";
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

export const metadata: Metadata = {
  title: "UFA Academy | Ultimate Fight Academy — Unleash Your Warrior",
  description:
    "Ultimate Fight Academy (UFA) at 6 of October City Club - Gate 7. Kids Martial Arts, MMA, Kickboxing, Boxing, Jiu-Jitsu & Ladies Training. Call 01032858805.",
  openGraph: {
    title: "UFA Academy | Unleash Your Warrior",
    description:
      "Kids Martial Arts, MMA, Kickboxing, Boxing, Jiu-Jitsu & Ladies Training at 6 of October City Club - Gate 7.",
    type: "website",
  },
};

const LANG_INIT_SCRIPT = `(function(){try{var l=localStorage.getItem('ufa-lang');if(l==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl';}else{document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}})();`;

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
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

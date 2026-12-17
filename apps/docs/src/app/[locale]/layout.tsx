import type { Metadata } from "next";
import { Noto_Sans_Khmer, Outfit } from "next/font/google";
import "../globals.css";
import { TranslationProvider, type Locale } from "@/components/translation-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeCustomizer } from "@/components/theme-customizer";
import { Toaster } from "@angkor-ui/react";

const notoKhmer = Noto_Sans_Khmer({
  subsets: ["khmer"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-khmer",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Angkor UI - Bilingual React Component Library",
  description:
    "Beautiful, accessible, animated copy-owned React components built for Khmer and international applications.",
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "km" }];
}

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  const activeLocale = (locale === "km" ? "km" : "en") as Locale;

  const themeInitScript = `
    (function() {
      try {
        var t = localStorage.getItem('angkor-theme');
        if (t && ['default','angkor-gold','bayon-stone','mekong-blue','royal-red'].indexOf(t) !== -1) {
          document.documentElement.setAttribute('data-theme', t);
        }
        var r = localStorage.getItem('angkor-radius');
        if (r && ['0','0.25','0.5','0.75','1'].indexOf(r) !== -1) {
          document.documentElement.style.setProperty('--radius', r + 'rem');
        }
        var d = localStorage.getItem('angkor-dark');
        var isDark = d !== null ? d === 'true' : window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (isDark) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      } catch (e) {}
    })();
  `;

  return (
    <html lang={activeLocale} className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${notoKhmer.variable} ${outfit.variable} min-h-full font-sans antialiased`}
        style={{
          // Override the default font fallback to use our custom web fonts
          //@ts-ignore
          "--font-sans": `var(--font-outfit), var(--font-khmer), "Khmer OS System", system-ui, sans-serif`,
        }}
      >
        <ThemeProvider>
          <TranslationProvider locale={activeLocale}>
            {children}
            <ThemeCustomizer />
            <Toaster locale={activeLocale} />
          </TranslationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

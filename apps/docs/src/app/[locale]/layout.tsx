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

const BASE_URL = "https://angkor-ui.toolskh.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isKm = locale === "km";

  const title = isKm
    ? "Angkor UI - បណ្តុំសមាសភាគ React ខ្មែរ/អង់គ្លេស"
    : "Angkor UI - Bilingual Khmer/English React Component Library";
  const description = isKm
    ? "បណ្តុំសមាសភាគ React ដ៏ស្រស់ស្អាត ងាយស្រួលប្រើ និងមានចលនា សម្រាប់កម្មវិធីខ្មែរ និងអន្តរជាតិ។ គាំទ្រ Khmer Date Picker លេខខ្មែរ (០-៩) និងគំរូ Login, Register, Dashboard។"
    : "Open-source bilingual Khmer & English React component library built on Radix UI, Tailwind CSS, and Motion. Includes 13 accessible components, Khmer Date Picker, 5 themes, CLI, and Login/Register/Dashboard templates.";

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: title,
      template: "%s | Angkor UI",
    },
    description,
    keywords: [
      "Angkor UI",
      "Khmer UI library",
      "React component library",
      "Khmer Date Picker",
      "Cambodia React UI",
      "Tailwind CSS Khmer",
      "Radix UI",
      "Next.js components",
      "shadcn Khmer",
      "សមាសភាគ React ខ្មែរ",
      "បណ្ណាល័យ UI ខ្មែរ",
    ],
    authors: [{ name: "Vanna Vanny", url: "https://github.com/vanny33" }],
    creator: "Vanna Vanny",
    alternates: {
      canonical: `${BASE_URL}/${isKm ? "km" : "en"}`,
      languages: {
        km: `${BASE_URL}/km`,
        en: `${BASE_URL}/en`,
        "x-default": `${BASE_URL}/km`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Angkor UI",
      title,
      description,
      url: `${BASE_URL}/${isKm ? "km" : "en"}`,
      locale: isKm ? "km_KH" : "en_US",
      alternateLocale: isKm ? ["en_US"] : ["km_KH"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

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

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Angkor UI",
      alternateName: ["Angkor UI Docs", "angkor-ui.toolskh.com"],
      url: BASE_URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Angkor UI",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: BASE_URL,
      description:
        "Open-source bilingual Khmer and English React component library built on Radix UI, Tailwind CSS, and Motion.",
      license: "https://opensource.org/licenses/MIT",
      author: {
        "@type": "Person",
        name: "Vanna Vanny",
        url: "https://github.com/vanny33",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ];

  return (
    <html lang={activeLocale} className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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

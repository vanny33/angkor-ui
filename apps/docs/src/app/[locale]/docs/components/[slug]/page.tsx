import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Locale } from "@/components/translation-provider";
import { ComponentPageClient } from "@/components/component-page-client";
import { componentsData } from "@/data/components-data";

interface ComponentPageProps {
  params: Promise<{
    locale: Locale;
    slug: string;
  }>;
}

const BASE_URL = "https://angkor-ui.toolskh.com";

export async function generateMetadata({ params }: ComponentPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const comp = componentsData[slug];
  if (!comp) return {};

  const activeLocale: Locale = locale === "km" ? "km" : "en";
  return {
    title: `${comp.name} Component`,
    description: comp.desc[activeLocale],
    alternates: {
      canonical: `${BASE_URL}/${activeLocale}/docs/components/${slug}`,
      languages: {
        km: `${BASE_URL}/km/docs/components/${slug}`,
        en: `${BASE_URL}/en/docs/components/${slug}`,
      },
    },
    openGraph: {
      title: `${comp.name} | Angkor UI`,
      description: comp.desc[activeLocale],
      url: `${BASE_URL}/${activeLocale}/docs/components/${slug}`,
    },
  };
}

export function generateStaticParams() {
  const slugs = Object.keys(componentsData);
  const locales = ["en", "km"];
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export default async function ComponentPage({ params }: ComponentPageProps) {
  const { locale, slug } = await params;
  const comp = componentsData[slug];

  if (!comp) {
    notFound();
  }

  return <ComponentPageClient locale={locale} slug={slug} />;
}

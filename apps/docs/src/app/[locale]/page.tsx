"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Terminal, Copy, Check, Sparkles, LayoutGrid, Type, ShieldCheck, Cpu, ArrowRight, Palette } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useTranslation } from "@/components/translation-provider";
import { useTheme, type ThemeType } from "@/components/theme-provider";
import { componentsData } from "@/data/components-data";
import {
  Button,
  Input,
  Checkbox,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent
} from "@angkor-ui/react";

export default function HomePage() {
  const { t, locale } = useTranslation();
  const { theme, setTheme } = useTheme();
  const [copied, setCopied] = useState(false);

  const initCommand = "npx angkor-ui@latest init";

  const handleCopy = () => {
    navigator.clipboard.writeText(initCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isKm = locale === "km";

  const heritageThemes: Array<{ id: ThemeType; label: string; kmLabel: string; dot: string }> = [
    { id: "default", label: "Default", kmLabel: "លំនាំដើម", dot: "bg-zinc-600" },
    { id: "angkor-gold", label: "Angkor Gold", kmLabel: "មាសអង្គរ", dot: "bg-amber-500" },
    { id: "bayon-stone", label: "Bayon Stone", kmLabel: "ថ្មបាយ័ន", dot: "bg-emerald-700" },
    { id: "mekong-blue", label: "Mekong Blue", kmLabel: "ខៀវមេគង្គ", dot: "bg-blue-600" },
    { id: "royal-red", label: "Royal Red", kmLabel: "ក្រហមរាជវាំង", dot: "bg-red-600" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-28 border-b border-border/60">
          {/* Subtle ambient radial glow + dot grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-primary/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3.5 py-1 text-xs font-semibold text-primary select-none shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Angkor UI v1.0.0
            </div>

            {/* Title / Subtitle */}
            <div className="space-y-4 max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
                Angkor <span className="text-primary">UI</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-foreground/90 leading-snug">
                {t("home.subtitle")}
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                {t("home.description")}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-3.5 pt-1">
              <Link href={`/${locale}/docs`}>
                <Button size="lg" className="px-7 font-semibold shadow-sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  {t("common.getStarted")}
                </Button>
              </Link>
              <Link href={`/${locale}/docs#components`}>
                <Button size="lg" variant="outline" className="px-7 font-semibold bg-background/80 backdrop-blur-sm">
                  {t("common.viewComponents")}
                </Button>
              </Link>
              <Link href={`/${locale}/playground`}>
                <Button size="lg" variant="ghost" className="px-6 font-semibold">
                  {t("common.playground")}
                </Button>
              </Link>
            </div>

            {/* Tagline */}
            <div className="max-w-2xl mx-auto px-5 py-3.5 border border-dashed border-border rounded-xl bg-card/60 backdrop-blur-sm">
              <p className="text-sm font-medium italic text-muted-foreground leading-relaxed">
                «{t("common.tagline")}»
              </p>
            </div>

            {/* CLI Command Box */}
            <div className="max-w-md mx-auto space-y-2 pt-1">
              <p className="text-xs text-muted-foreground font-medium">
                {t("home.initCommand")}
              </p>
              <div className="flex items-center justify-between gap-3 bg-card px-4 py-3 rounded-xl border border-border font-mono text-sm shadow-sm">
                <span className="flex items-center gap-2.5 text-foreground/90 select-all truncate">
                  <Terminal className="h-4 w-4 text-primary shrink-0" />
                  {initCommand}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCopy}
                  className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted shrink-0"
                  animated={false}
                  aria-label="Copy command"
                >
                  {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Live Components Preview Showcase */}
        <section className="py-16 lg:py-20 border-b border-border bg-muted/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
                {isKm ? "សាកល្បងសមាសភាគផ្ទាល់" : "Interactive Preview"}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {isKm
                  ? "សាកល្បងប្រើប្រាស់សមាសភាគមួយចំនួនក្នុងចំណោម ១០ សមាសភាគដោយផ្ទាល់ និងប្តូរស្បែកពណ៌ខ្មែរខាងក្រោម"
                  : "Try our bilingual components live and switch between 5 Cambodian-inspired color themes"}
              </p>
            </div>

            {/* Live Heritage Theme Switcher Pill Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground mr-1">
                <Palette className="h-3.5 w-3.5 text-primary" />
                {isKm ? "ស្បែកពណ៌៖" : "Live Theme:"}
              </span>
              {heritageThemes.map((item) => {
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTheme(item.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent"
                    }`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full ring-1 ring-white/40 ${item.dot}`} />
                    {isKm ? item.kmLabel : item.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              
              {/* Preview Card 1: Buttons & Inputs */}
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <h3 className="text-base font-bold">
                      {isKm ? "ប៊ូតុង និងប្រអប់បញ្ចូល" : "Controls & Forms"}
                    </h3>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      Button · Input
                    </span>
                  </div>
                  
                  {/* Buttons Showcase */}
                  <div className="space-y-3">
                    <span className="text-xs font-semibold text-muted-foreground">
                      {isKm ? "ជម្រើសរចនាប័ទ្មប៊ូតុង" : "Button Variants"}
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      <Button variant="default">{isKm ? "ចម្បង" : "Primary"}</Button>
                      <Button variant="success">{isKm ? "ជោគជ័យ" : "Success"}</Button>
                      <Button variant="outline">{isKm ? "ស៊ុម" : "Outline"}</Button>
                      <Button variant="ghost">{isKm ? "ស្រាល" : "Ghost"}</Button>
                      <Button variant="destructive">{isKm ? "លុប" : "Destructive"}</Button>
                    </div>
                  </div>

                  {/* Input Showcase */}
                  <div className="pt-2">
                    <Input
                      label={isKm ? "ឈ្មោះអ្នកប្រើប្រាស់ពីរភាសា" : "Bilingual Username"}
                      placeholder={isKm ? "បញ្ចូលឈ្មោះអ្នកប្រើប្រាស់..." : "Enter username..."}
                      maxLength={15}
                      helperText={isKm ? "គាំទ្រការរាប់ចំនួនតួអក្សរអតិបរមា" : "Supports live character limit counter"}
                      requiredIndicator
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Preview Card 2: Tabs & Checkbox */}
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <h3 className="text-base font-bold">
                      {isKm ? "ការរុករក និងប្រអប់ធីក" : "Navigation & Checkbox"}
                    </h3>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      Tabs · Checkbox
                    </span>
                  </div>

                  {/* Tabs Showcase */}
                  <div className="space-y-3">
                    <span className="text-xs font-semibold text-muted-foreground">
                      {isKm ? "ផ្ទាំង Tabs បែប Pill" : "Animated Pill Tabs"}
                    </span>
                    <Tabs defaultValue="general" variant="pill">
                      <TabsList>
                        <TabsTrigger value="general">{isKm ? "ទូទៅ" : "General"}</TabsTrigger>
                        <TabsTrigger value="security">{isKm ? "សុវត្ថិភាព" : "Security"}</TabsTrigger>
                      </TabsList>
                      <TabsContent value="general" className="p-3.5 bg-muted/40 border border-border rounded-lg text-sm mt-3 leading-relaxed">
                        {isKm
                          ? "ការកំណត់ទូទៅសម្រាប់គម្រោង និងរចនាប័ទ្មពុម្ពអក្សរខ្មែរ។"
                          : "General configuration panel values with smooth spring tab transitions."}
                      </TabsContent>
                      <TabsContent value="security" className="p-3.5 bg-muted/40 border border-border rounded-lg text-sm mt-3 leading-relaxed">
                        {isKm
                          ? "ការកំណត់សុវត្ថិភាព សោសម្ងាត់ និងការការពារគណនី។"
                          : "Security keys, access tokens, and verification options panel."}
                      </TabsContent>
                    </Tabs>
                  </div>

                  {/* Checkbox Showcase */}
                  <div className="pt-2">
                    <Checkbox
                      id="accept-terms"
                      label={isKm ? "ខ្ញុំយល់ព្រមតាមលក្ខខណ្ឌប្រើប្រាស់" : "I agree to the terms and conditions"}
                      description={isKm ? "សូមអានលក្ខខណ្ឌលម្អិតមុនពេលចុចយល់ព្រម។" : "Please read the details before accepting."}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-center leading-snug">
              {t("home.featuresTitle")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Feature 1 */}
              <div className="rounded-xl border border-border bg-card p-6 space-y-3.5 shadow-sm hover:border-primary/40 hover:shadow-md transition-all">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <LayoutGrid className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground leading-snug">
                  {t("home.featureCopyOwnedTitle")}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t("home.featureCopyOwnedDesc")}
                </p>
              </div>

              {/* Feature 2 */}
              <div className="rounded-xl border border-border bg-card p-6 space-y-3.5 shadow-sm hover:border-primary/40 hover:shadow-md transition-all">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Type className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground leading-snug">
                  {t("home.featureKhmerTitle")}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t("home.featureKhmerDesc")}
                </p>
              </div>

              {/* Feature 3 */}
              <div className="rounded-xl border border-border bg-card p-6 space-y-3.5 shadow-sm hover:border-primary/40 hover:shadow-md transition-all">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground leading-snug">
                  {t("home.featureAnimatedTitle")}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t("home.featureAnimatedDesc")}
                </p>
              </div>

              {/* Feature 4 */}
              <div className="rounded-xl border border-border bg-card p-6 space-y-3.5 shadow-sm hover:border-primary/40 hover:shadow-md transition-all">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground leading-snug">
                  {t("home.featureAccessibleTitle")}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t("home.featureAccessibleDesc")}
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* All 10 Components Quick Gallery */}
        <section className="py-16 lg:py-20 border-t border-border bg-muted/15">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                  {isKm ? "សមាសភាគទាំង ១៣" : "Explore All 13 Components"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {isKm
                    ? "សមាសភាគនីមួយៗភ្ជាប់មកជាមួយការបង្ហាញផ្ទាល់ កូដឧទាហរណ៍ និងការណែនាំលទ្ធភាពប្រើប្រាស់។"
                    : "Each component ships with interactive previews, TypeScript props, and WAI-ARIA accessibility."}
                </p>
              </div>
              <Link
                href={`/${locale}/docs#components`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                {isKm ? "មើលឯកសារទាំងអស់" : "Browse full docs"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {Object.entries(componentsData).map(([slug, comp]) => (
                <Link
                  key={slug}
                  href={`/${locale}/docs/components/${slug}`}
                  className="group rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/50 hover:shadow-md flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {comp.name}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {comp.desc[locale]}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

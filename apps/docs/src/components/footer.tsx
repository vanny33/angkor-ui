"use client";

import React from "react";
import Link from "next/link";
import { useTranslation } from "./translation-provider";

export function Footer() {
  const { locale, t } = useTranslation();
  const isKm = locale === "km";

  return (
    <footer className="border-t border-border bg-muted/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-border/70">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-3">
            <Link href={`/${locale}`} className="inline-flex items-center gap-2.5 select-none">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-extrabold text-sm shadow-sm">
                A
              </span>
              <span className="text-lg font-bold tracking-tight text-foreground">
                Angkor <span className="text-primary">UI</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-sm leading-relaxed">
              {t("common.tagline")}
            </p>
          </div>

          {/* Docs Links */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              {t("common.docs")}
            </h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>
                <Link href={`/${locale}/docs`} className="hover:text-primary transition-colors">
                  {isKm ? "សេចក្តីផ្តើម" : "Introduction"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/docs/installation`} className="hover:text-primary transition-colors">
                  {t("common.installation")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/docs/cli`} className="hover:text-primary transition-colors">
                  {t("common.cli")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/playground`} className="hover:text-primary transition-colors">
                  {t("common.playground")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/templates`} className="hover:text-primary transition-colors">
                  {isKm ? "គំរូទំព័រ (Templates)" : "Templates"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Components */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              {t("common.components")}
            </h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>
                <Link href={`/${locale}/docs/components/button`} className="hover:text-primary transition-colors">
                  Button
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/docs/components/select`} className="hover:text-primary transition-colors">
                  Select
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/docs/components/data-table`} className="hover:text-primary transition-colors">
                  Data Table
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/docs/components/date-picker`} className="hover:text-primary transition-colors">
                  Khmer Date Picker
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            © {new Date().getFullYear()} Angkor UI Component Library. Open-source under MIT License.
          </span>
          <span>
            {isKm ? "បង្កើតឡើងដោយ 💛 សម្រាប់កម្ពុជា និងពិភពលោក" : "Made with 💛 for Cambodia & the World."}
          </span>
        </div>
      </div>
    </footer>
  );
}

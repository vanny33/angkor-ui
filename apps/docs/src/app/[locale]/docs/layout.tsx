"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { ChevronDown, BookOpen } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { cn } from "@angkor-ui/react";

interface DocsLayoutProps {
  children: React.ReactNode;
}

export default function DocsLayout({ children }: DocsLayoutProps) {
  const pathname = usePathname();
  const params = useParams();
  const locale = params.locale as string;
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const sections = [
    {
      title: locale === "en" ? "Getting Started" : "ចាប់ផ្តើមដំបូង",
      items: [
        { href: `/${locale}/docs`, label: locale === "en" ? "Introduction" : "សេចក្តីផ្តើម" },
        { href: `/${locale}/docs/installation`, label: locale === "en" ? "Installation" : "ការដំឡើង" },
        { href: `/${locale}/docs/cli`, label: locale === "en" ? "CLI" : "CLI របស់ Angkor UI" },
      ],
    },
    {
      title: locale === "en" ? "Components" : "សមាសភាគ (Components)",
      badge: "13",
      items: [
        { href: `/${locale}/docs/components/button`, label: "Button" },
        { href: `/${locale}/docs/components/input`, label: "Input" },
        { href: `/${locale}/docs/components/select`, label: "Select" },
        { href: `/${locale}/docs/components/dialog`, label: "Dialog" },
        { href: `/${locale}/docs/components/toast`, label: "Toast" },
        { href: `/${locale}/docs/components/data-table`, label: "Data Table" },
        { href: `/${locale}/docs/components/date-picker`, label: "Khmer Date Picker" },
        { href: `/${locale}/docs/components/checkbox`, label: "Checkbox" },
        { href: `/${locale}/docs/components/tabs`, label: "Tabs" },
        { href: `/${locale}/docs/components/radio-group`, label: "Radio Group" },
        { href: `/${locale}/docs/components/switch`, label: "Switch" },
        { href: `/${locale}/docs/components/badge`, label: "Badge" },
        { href: `/${locale}/docs/components/alert`, label: "Alert" },
      ],
    },
  ];

  const activeItemLabel =
    sections.flatMap((s) => s.items).find((item) => item.href === pathname)?.label ||
    (locale === "en" ? "Documentation" : "ឯកសារណែនាំ");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 flex flex-col md:flex-row gap-8 py-8">
        
        {/* Mobile Collapsible Docs Nav Trigger */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setMobileNavOpen((open) => !open)}
            aria-expanded={mobileNavOpen}
            className="flex w-full items-center justify-between rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-sm"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <span>{activeItemLabel}</span>
            </span>
            <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", mobileNavOpen && "rotate-180")} />
          </button>
        </div>

        {/* Sidebar Left Navigation */}
        <aside
          className={cn(
            "w-full md:w-64 md:shrink-0 md:border-r border-border md:pr-6 select-none",
            mobileNavOpen ? "block border-b pb-6" : "hidden md:block"
          )}
        >
          <nav className="md:sticky md:top-24 space-y-6 text-sm" aria-label="Documentation navigation">
            {sections.map((section, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between px-2.5">
                  <h4 className="font-semibold text-foreground uppercase tracking-wider text-xs">
                    {section.title}
                  </h4>
                  {section.badge && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                      {section.badge}
                    </span>
                  )}
                </div>
                <ul className="space-y-1">
                  {section.items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileNavOpen(false)}
                          className={cn(
                            "block rounded-md px-2.5 py-1.5 transition-colors",
                            isActive
                              ? "bg-primary/10 text-primary font-semibold"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 md:pl-2">
          <div className="prose prose-slate dark:prose-invert max-w-none">
            {children}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}

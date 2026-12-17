"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  FileText,
  Box,
  Play,
  Palette,
  Sun,
  Moon,
  Languages,
  CornerDownLeft,
  X,
} from "lucide-react";
import { useTranslation } from "./translation-provider";
import { useTheme, type ThemeType } from "./theme-provider";
import { componentsData } from "@/data/components-data";

interface SearchItem {
  id: string;
  group: string;
  label: string;
  subtitle?: string;
  keywords: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandSearch() {
  const { t, locale, setLocale } = useTranslation();
  const { setTheme, darkMode, setDarkMode } = useTheme();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const isKm = locale === "km";

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const allItems: SearchItem[] = useMemo(() => {
    const guidesGroup = isKm ? "មគ្គុទ្ទេសក៍" : "Guides";
    const componentsGroup = isKm ? "សមាសភាគ" : "Components";
    const actionsGroup = isKm ? "សកម្មភាពរហ័ស" : "Quick Actions";

    const guideItems: SearchItem[] = [
      {
        id: "guide-intro",
        group: guidesGroup,
        label: isKm ? "សេចក្តីផ្តើម" : "Introduction",
        subtitle: isKm ? "ទស្សនវិជ្ជា និងស្ថាបត្យកម្ម" : "Philosophy, architecture & Khmer typography",
        keywords: "introduction intro overview philosophy typography សេចក្តីផ្តើម",
        icon: <FileText className="h-4 w-4 text-muted-foreground" />,
        action: () => navigate(`/${locale}/docs`),
      },
      {
        id: "guide-install",
        group: guidesGroup,
        label: isKm ? "ការដំឡើង" : "Installation",
        subtitle: isKm ? "រៀបចំគម្រោង និង Tailwind CSS" : "Setup React, Tailwind CSS & init CLI",
        keywords: "installation install setup tailwind config ការដំឡើង",
        icon: <FileText className="h-4 w-4 text-muted-foreground" />,
        action: () => navigate(`/${locale}/docs/installation`),
      },
      {
        id: "guide-cli",
        group: guidesGroup,
        label: isKm ? "ពាក្យបញ្ជា CLI" : "CLI Commands",
        subtitle: "npx angkor-ui@latest init | list | add",
        keywords: "cli init add list command terminal ពាក្យបញ្ជា",
        icon: <FileText className="h-4 w-4 text-muted-foreground" />,
        action: () => navigate(`/${locale}/docs/cli`),
      },
      {
        id: "guide-playground",
        group: guidesGroup,
        label: isKm ? "កន្លែងសាកល្បង (Playground)" : "Interactive Playground",
        subtitle: isKm ? "សាកល្បងសមាសភាគទាំង ១៣ រួមគ្នា" : "Try all 13 components together live",
        keywords: "playground sandbox demo dashboard កន្លែងសាកល្បង",
        icon: <Play className="h-4 w-4 text-primary" />,
        action: () => navigate(`/${locale}/playground`),
      },
      {
        id: "guide-templates",
        group: guidesGroup,
        label: isKm ? "គំរូទំព័រ (Login, Register, Dashboard)" : "Templates (Login, Register, Dashboard)",
        subtitle: "npx angkor-ui@latest add login-template | register-template | dashboard-template",
        keywords: "template login register signup dashboard auth admin គំរូ ចូលគណនី ចុះឈ្មោះ ផ្ទាំងគ្រប់គ្រង",
        icon: <Box className="h-4 w-4 text-primary" />,
        action: () => navigate(`/${locale}/templates`),
      },
    ];

    const compItems: SearchItem[] = Object.entries(componentsData).map(([slug, comp]) => ({
      id: `comp-${slug}`,
      group: componentsGroup,
      label: comp.name,
      subtitle: comp.desc[locale],
      keywords: `${slug} ${comp.name} ${comp.desc.en} ${comp.desc.km}`,
      icon: <Box className="h-4 w-4 text-primary" />,
      action: () => navigate(`/${locale}/docs/components/${slug}`),
    }));

    const themeChoices: Array<{ id: ThemeType; label: string }> = [
      { id: "default", label: "Default" },
      { id: "angkor-gold", label: "Angkor Gold" },
      { id: "bayon-stone", label: "Bayon Stone" },
      { id: "mekong-blue", label: "Mekong Blue" },
      { id: "royal-red", label: "Royal Red" },
    ];

    const actionItems: SearchItem[] = [
      {
        id: "action-dark",
        group: actionsGroup,
        label: darkMode
          ? isKm
            ? "ប្តូរទៅមុខងារភ្លឺ (Light Mode)"
            : "Switch to Light Mode"
          : isKm
          ? "ប្តូរទៅមុខងារងងឹត (Dark Mode)"
          : "Switch to Dark Mode",
        keywords: "dark light mode theme appearance ងងឹត ភ្លឺ",
        icon: darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-muted-foreground" />,
        action: () => {
          setDarkMode(!darkMode);
          setOpen(false);
        },
      },
      {
        id: "action-lang",
        group: actionsGroup,
        label: isKm ? "ប្តូរភាសាទៅជា English" : "Switch Language to ភាសាខ្មែរ (Khmer)",
        keywords: "language locale khmer english ភាសា ខ្មែរ",
        icon: <Languages className="h-4 w-4 text-muted-foreground" />,
        action: () => {
          setOpen(false);
          setLocale(isKm ? "en" : "km");
        },
      },
      ...themeChoices.map((th) => ({
        id: `action-theme-${th.id}`,
        group: actionsGroup,
        label: isKm ? `ស្បែកពណ៌៖ ${th.label}` : `Theme: ${th.label}`,
        keywords: `theme color palette ${th.label} ${th.id} ស្បែកពណ៌`,
        icon: <Palette className="h-4 w-4 text-muted-foreground" />,
        action: () => {
          setTheme(th.id);
          setOpen(false);
        },
      })),
    ];

    return [...guideItems, ...compItems, ...actionItems];
  }, [locale, isKm, darkMode]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q))
    );
  }, [allItems, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (filteredItems.length ? (prev + 1) % filteredItems.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filteredItems.length ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
      );
    } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
      e.preventDefault();
      filteredItems[selectedIndex].action();
    }
  };

  // Group filtered items while preserving flat index
  const grouped = useMemo(() => {
    const map = new Map<string, Array<{ item: SearchItem; flatIndex: number }>>();
    filteredItems.forEach((item, idx) => {
      const list = map.get(item.group) || [];
      list.push({ item, flatIndex: idx });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filteredItems]);

  return (
    <>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("common.search")}
        className="hidden lg:inline-flex items-center gap-2.5 h-9 w-56 justify-between rounded-lg border border-border bg-muted/40 px-3 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
      >
        <span className="flex items-center gap-2 truncate">
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{t("common.search")}</span>
        </span>
        <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-0.5 rounded border border-border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
          Ctrl K
        </kbd>
      </button>

      {/* Compact trigger for medium screens */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("common.search")}
        className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
      >
        <Search className="h-4 w-4" />
      </button>

      {/* Modal Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm p-4 pt-[12vh]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("common.search")}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl"
          >
            {/* Search Input Header */}
            <div className="flex items-center border-b border-border px-3.5 py-2.5 gap-2.5">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t("common.search")}
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none leading-snug"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded border border-border px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground hover:text-foreground cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[360px] overflow-y-auto p-2 space-y-3">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted-foreground">
                  {isKm ? "រកមិនឃើញលទ្ធផលទេ។" : "No matching results found."}
                </div>
              ) : (
                grouped.map(([groupName, entries]) => (
                  <div key={groupName} className="space-y-1">
                    <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {groupName}
                    </div>
                    {entries.map(({ item, flatIndex }) => {
                      const isActive = flatIndex === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIndex)}
                          onClick={item.action}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                            isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted/60"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="shrink-0">{item.icon}</span>
                            <div className="min-w-0">
                              <div className="text-sm font-medium leading-snug truncate">{item.label}</div>
                              {item.subtitle && (
                                <div className="text-xs text-muted-foreground truncate leading-snug">
                                  {item.subtitle}
                                </div>
                              )}
                            </div>
                          </div>
                          {isActive && <CornerDownLeft className="h-3.5 w-3.5 shrink-0 opacity-70" />}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-border bg-muted/30 px-3.5 py-2 text-[11px] text-muted-foreground">
              <div className="flex items-center gap-3">
                <span>↑↓ {isKm ? "រុករក" : "Navigate"}</span>
                <span>↵ {isKm ? "ជ្រើសរើស" : "Select"}</span>
              </div>
              <span>{filteredItems.length} {isKm ? "លទ្ធផល" : "items"}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

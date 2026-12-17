"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Languages, Palette, Menu, X, Github, Check } from "lucide-react";
import { useTranslation } from "./translation-provider";
import { useTheme, type ThemeType } from "./theme-provider";
import { CommandSearch } from "./command-search";
import { Button } from "@angkor-ui/react";

export function Header() {
  const { t, locale, setLocale } = useTranslation();
  const { theme, setTheme, darkMode, setDarkMode } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const closeThemeMenu = (event: MouseEvent) => {
      if (!themeMenuRef.current?.contains(event.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setThemeMenuOpen(false);
    };

    document.addEventListener("mousedown", closeThemeMenu);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeThemeMenu);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const handleLanguageToggle = () => {
    setLocale(locale === "en" ? "km" : "en");
  };

  const themesList: Array<{ name: ThemeType; label: string; color: string }> = [
    { name: "default", label: "Default", color: "bg-zinc-500" },
    { name: "angkor-gold", label: "Angkor Gold", color: "bg-amber-500" },
    { name: "bayon-stone", label: "Bayon Stone", color: "bg-emerald-700" },
    { name: "mekong-blue", label: "Mekong Blue", color: "bg-blue-600" },
    { name: "royal-red", label: "Royal Red", color: "bg-red-600" },
  ];

  const activeThemeItem = themesList.find((item) => item.name === theme) || themesList[0];
  const docsLink = `/${locale}/docs`;

  const navLinkClass = (isActive: boolean) =>
    `px-3 py-1.5 rounded-md transition-colors ${
      isActive
        ? "bg-primary/10 text-primary font-semibold"
        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
    }`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Branding Logo */}
        <div className="flex items-center gap-6">
          <Link href={`/${locale}`} className="flex items-center gap-2.5 select-none group">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-extrabold text-lg border border-primary/20 shadow-sm transition-transform group-hover:scale-105">
              A
            </span>
            <span className="text-xl font-bold tracking-tight text-foreground">
              Angkor <span className="text-primary">UI</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium" aria-label="Main navigation">
            <Link
              href={`/${locale}`}
              className={navLinkClass(pathname === `/${locale}`)}
            >
              {t("common.home")}
            </Link>
            <Link
              href={docsLink}
              className={navLinkClass(pathname.startsWith(`/${locale}/docs`))}
            >
              {t("common.docs")}
            </Link>
            <Link
              href={`/${locale}/playground`}
              className={navLinkClass(pathname.startsWith(`/${locale}/playground`))}
            >
              {t("common.playground")}
            </Link>
            <Link
              href={`/${locale}/templates`}
              className={navLinkClass(pathname.startsWith(`/${locale}/templates`))}
            >
              {locale === "km" ? "គំរូទំព័រ" : "Templates"}
            </Link>
          </nav>
        </div>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-2">
          <CommandSearch />

          {/* Theme Selector */}
          <div className="relative" ref={themeMenuRef}>
            <Button
              variant="ghost"
              size="sm"
              className="h-9 px-2.5 gap-2 text-xs"
              animated={false}
              aria-label="Change theme"
              aria-expanded={themeMenuOpen}
              aria-controls="theme-menu"
              onClick={() => setThemeMenuOpen((open) => !open)}
            >
              <span className={`h-3 w-3 rounded-full ring-1 ring-border ${activeThemeItem.color}`} />
              <Palette className="h-4 w-4 text-muted-foreground" />
            </Button>
            {themeMenuOpen && (
            <div id="theme-menu" role="menu" aria-label="Color theme" className="absolute right-0 mt-2 w-48 origin-top-right rounded-lg border border-border bg-popover p-1.5 shadow-lg z-50">
              <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {t("common.themeSelector")}
              </div>
              {themesList.map((tItem) => (
                <button
                  key={tItem.name}
                  type="button"
                  role="menuitemradio"
                  aria-checked={theme === tItem.name}
                  onClick={() => {
                    setTheme(tItem.name);
                    setThemeMenuOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-xs text-left cursor-pointer transition-colors hover:bg-accent ${
                    theme === tItem.name ? "font-semibold text-primary bg-primary/5" : "text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className={`h-3 w-3 rounded-full ${tItem.color}`} />
                    {tItem.label}
                  </span>
                  {theme === tItem.name && <Check className="h-3.5 w-3.5 text-primary" />}
                </button>
              ))}
            </div>
            )}
          </div>

          {/* Language Switcher */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLanguageToggle}
            leftIcon={<Languages className="h-4 w-4" />}
            className="text-xs h-9 px-3"
            animated={false}
          >
            {locale === "en" ? "ខ្មែរ" : "English"}
          </Button>

          {/* Dark Mode Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDarkMode(!darkMode)}
            className="h-9 w-9"
            animated={false}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </Button>

          <a
            href="https://github.com/vanny33/angkor-ui"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-muted-foreground hover:text-foreground"
            aria-label="GitHub Repository"
          >
            <Github className="h-5 w-5" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center gap-1">
          <CommandSearch />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDarkMode(!darkMode)}
            className="h-9 w-9"
            animated={false}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="h-9 w-9"
            animated={false}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 p-4 flex flex-col gap-4 shadow-lg">
          <nav className="flex flex-col gap-1 font-medium text-sm" aria-label="Mobile navigation">
            <Link
              href={`/${locale}`}
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass(pathname === `/${locale}`)}
            >
              {t("common.home")}
            </Link>
            <Link
              href={docsLink}
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass(pathname.startsWith(`/${locale}/docs`))}
            >
              {t("common.docs")}
            </Link>
            <Link
              href={`/${locale}/playground`}
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass(pathname.startsWith(`/${locale}/playground`))}
            >
              {t("common.playground")}
            </Link>
            <Link
              href={`/${locale}/templates`}
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass(pathname.startsWith(`/${locale}/templates`))}
            >
              {locale === "km" ? "គំរូទំព័រ" : "Templates"}
            </Link>
          </nav>
          
          <div className="border-t border-border pt-4 flex flex-col gap-3">
            {/* Theme switcher for mobile */}
            <div className="flex flex-wrap gap-2">
              {themesList.map((tItem) => (
                <button
                  key={tItem.name}
                  type="button"
                  onClick={() => setTheme(tItem.name)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-md text-xs cursor-pointer transition-colors ${
                    theme === tItem.name ? "border-primary bg-primary/10 text-primary font-semibold" : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${tItem.color}`} />
                  {tItem.label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  handleLanguageToggle();
                  setMobileMenuOpen(false);
                }}
                leftIcon={<Languages className="h-4 w-4" />}
                className="text-xs flex-1"
                animated={false}
              >
                {locale === "en" ? "ភាសាខ្មែរ" : "English"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

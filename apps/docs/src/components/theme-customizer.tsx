"use client";

import React, { useState } from "react";
import { SlidersHorizontal, X, Check, Copy, Sun, Moon, RotateCcw } from "lucide-react";
import { useTheme, type ThemeType, type RadiusType } from "./theme-provider";
import { useTranslation } from "./translation-provider";
import { Button } from "@angkor-ui/react";

const themes: Array<{ id: ThemeType; label: string; km: string; swatch: string }> = [
  { id: "default", label: "Default", km: "លំនាំដើម", swatch: "bg-zinc-600" },
  { id: "angkor-gold", label: "Angkor Gold", km: "មាសអង្គរ", swatch: "bg-amber-500" },
  { id: "bayon-stone", label: "Bayon Stone", km: "ថ្មបាយ័ន", swatch: "bg-emerald-700" },
  { id: "mekong-blue", label: "Mekong Blue", km: "ខៀវមេគង្គ", swatch: "bg-blue-600" },
  { id: "royal-red", label: "Royal Red", km: "ក្រហមរាជវាំង", swatch: "bg-red-600" },
];

const radii: RadiusType[] = ["0", "0.25", "0.5", "0.75", "1"];

export function ThemeCustomizer() {
  const { theme, setTheme, darkMode, setDarkMode, radius, setRadius } = useTheme();
  const { locale } = useTranslation();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const isKm = locale === "km";

  const handleCopyConfig = () => {
    const cssSnippet = `/* Angkor UI Theme Configuration */
/* Add data-theme="${theme}"${darkMode ? ' class="dark"' : ""} to <html> */
:root {
  --radius: ${radius}rem;
}`;
    navigator.clipboard.writeText(cssSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setTheme("default");
    setRadius("0.5");
  };

  return (
    <>
      {/* Floating Customizer Trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={isKm ? "កែសម្រួលស្បែកពណ៌" : "Customize theme"}
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-card/95 px-3.5 py-2.5 text-xs font-semibold text-foreground shadow-lg backdrop-blur-md transition-all hover:border-primary/50 hover:shadow-xl cursor-pointer"
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
        <span className="hidden sm:inline">{isKm ? "កែស្បែកពណ៌" : "Customize"}</span>
      </button>

      {/* Slide-over Customizer Panel */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isKm ? "កែសម្រួលស្បែកពណ៌" : "Theme Customizer"}
            className="flex h-full w-full max-w-xs flex-col border-l border-border bg-popover text-popover-foreground shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h3 className="text-sm font-bold leading-snug">
                  {isKm ? "កែសម្រួលស្បែកពណ៌" : "Theme Customizer"}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {isKm ? "សាកល្បងពណ៌ និងគែមកោងផ្ទាល់" : "Preview colors, radius & mode live"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close customizer"
                className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Color Palette */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {isKm ? "ក្ដារពណ៌ខ្មែរ" : "Color Palette"}
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {themes.map((tItem) => {
                    const active = theme === tItem.id;
                    return (
                      <button
                        key={tItem.id}
                        type="button"
                        onClick={() => setTheme(tItem.id)}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background text-foreground hover:bg-muted/60"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className={`h-3.5 w-3.5 rounded-full ${tItem.swatch}`} />
                          {isKm ? tItem.km : tItem.label}
                        </span>
                        {active && <Check className="h-3.5 w-3.5 text-primary" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Border Radius */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {isKm ? "កម្រិតកោងជ្រុង (Radius)" : "Border Radius"}
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {radii.map((r) => {
                    const active = radius === r;
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRadius(r)}
                        className={`rounded-md border py-1.5 text-xs font-mono font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground hover:bg-muted/60"
                        }`}
                      >
                        {r}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Appearance Mode */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {isKm ? "របៀបបង្ហាញ" : "Appearance"}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDarkMode(false)}
                    className={`flex items-center justify-center gap-2 rounded-lg border py-2 text-xs font-medium transition-colors cursor-pointer ${
                      !darkMode
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    {isKm ? "ភ្លឺ" : "Light"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDarkMode(true)}
                    className={`flex items-center justify-center gap-2 rounded-lg border py-2 text-xs font-medium transition-colors cursor-pointer ${
                      darkMode
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    {isKm ? "ងងឹត" : "Dark"}
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-border p-4 flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                className="text-xs"
                animated={false}
              >
                {isKm ? "លំនាំដើម" : "Reset"}
              </Button>
              <Button
                size="sm"
                onClick={handleCopyConfig}
                leftIcon={copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                className="flex-1 text-xs"
                animated={false}
              >
                {copied ? (isKm ? "បានចម្លង!" : "Copied CSS!") : isKm ? "ចម្លង CSS" : "Copy CSS"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeType = "default" | "angkor-gold" | "bayon-stone" | "mekong-blue" | "royal-red";
export type RadiusType = "0" | "0.25" | "0.5" | "0.75" | "1";

interface ThemeContextProps {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  radius: RadiusType;
  setRadius: (radius: RadiusType) => void;
}

const ThemeContext = createContext<ThemeContextProps | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeType>("default");
  const [darkMode, setDarkModeState] = useState(false);
  const [radius, setRadiusState] = useState<RadiusType>("0.5");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("angkor-theme") as ThemeType | null;
    if (savedTheme && ["default", "angkor-gold", "bayon-stone", "mekong-blue", "royal-red"].includes(savedTheme)) {
      setThemeState(savedTheme);
    }

    const savedRadius = localStorage.getItem("angkor-radius") as RadiusType | null;
    if (savedRadius && ["0", "0.25", "0.5", "0.75", "1"].includes(savedRadius)) {
      setRadiusState(savedRadius);
    }

    const storedDark = localStorage.getItem("angkor-dark");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = storedDark !== null ? storedDark === "true" : systemPrefersDark;
    setDarkModeState(isDark);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = window.document.documentElement;
    root.setAttribute("data-theme", theme);
    localStorage.setItem("angkor-theme", theme);
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("angkor-dark", String(darkMode));
  }, [darkMode, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const root = window.document.documentElement;
    root.style.setProperty("--radius", `${radius}rem`);
    localStorage.setItem("angkor-radius", radius);
  }, [radius, hydrated]);

  const setTheme = (newTheme: ThemeType) => setThemeState(newTheme);
  const setDarkMode = (dark: boolean) => setDarkModeState(dark);
  const setRadius = (newRadius: RadiusType) => setRadiusState(newRadius);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, darkMode, setDarkMode, radius, setRadius }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

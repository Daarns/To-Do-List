"use client";

import { useCallback, useEffect, useState } from "react";

import { THEME_PREFERENCE } from "@/constants/task.constants";
import {
  loadThemePreference,
  saveThemePreference,
} from "@/services/preference-storage.service";
import type { ThemePreference } from "@/types/task";

const THEME_SEQUENCE = [
  THEME_PREFERENCE.System,
  THEME_PREFERENCE.Light,
  THEME_PREFERENCE.Dark,
] as const;

function applyTheme(theme: ThemePreference): void {
  if (theme === THEME_PREFERENCE.System) {
    delete document.documentElement.dataset.theme;
    return;
  }

  document.documentElement.dataset.theme = theme;
}

interface UseThemeResult {
  cycleTheme: () => void;
  theme: ThemePreference;
}

export function useTheme(): UseThemeResult {
  const [theme, setTheme] = useState<ThemePreference>(THEME_PREFERENCE.System);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const storedTheme = loadThemePreference(window.localStorage);
      setTheme(storedTheme);
      applyTheme(storedTheme);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const cycleTheme = useCallback((): void => {
    setTheme((currentTheme) => {
      const currentIndex = THEME_SEQUENCE.indexOf(currentTheme);
      const nextTheme =
        THEME_SEQUENCE[(currentIndex + 1) % THEME_SEQUENCE.length] ??
        THEME_PREFERENCE.System;

      applyTheme(nextTheme);
      saveThemePreference(window.localStorage, nextTheme);
      return nextTheme;
    });
  }, []);

  return { cycleTheme, theme };
}

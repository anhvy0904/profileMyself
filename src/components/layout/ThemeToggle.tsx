"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // The toggle still works when the browser blocks storage.
    }
  }

  return (
    <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle dark mode">
      <Moon size={21} className="dark:hidden" />
      <Sun size={21} className="hidden dark:block" />
    </button>
  );
}

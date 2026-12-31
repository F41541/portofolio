"use client";

import * as React from "react";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "theme";

function applyTheme(theme: "light" | "dark") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className,
  showLabel = false,
}) => {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const sync = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    sync();

    const handleToggle = () => {
      const next = document.documentElement.classList.contains("dark")
        ? "light"
        : "dark";
      applyTheme(next);
      sync();
    };

    const handleSet = (event: Event) => {
      const detail = (event as CustomEvent<"light" | "dark">).detail;
      if (detail === "dark" || detail === "light") {
        applyTheme(detail);
        sync();
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        const next = event.newValue === "dark" ? "dark" : "light";
        document.documentElement.classList.toggle("dark", next === "dark");
        sync();
      }
    };

    window.addEventListener("toggle-theme", handleToggle);
    window.addEventListener("set-theme", handleSet);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("toggle-theme", handleToggle);
      window.removeEventListener("set-theme", handleSet);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("toggle-theme"))}
      suppressHydrationWarning
      className={cn(
        "flex items-center justify-center gap-2 min-h-[40px] min-w-[40px] p-2.5 rounded-lg bg-surface-elevated/60 hover:bg-surface-elevated border border-border-subtle text-text-secondary hover:text-text-primary transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald select-none cursor-pointer",
        className
      )}
      aria-label={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
      title={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isDark ? (
          <Sun className="w-4 h-4" />
        ) : (
          <Moon className="w-4 h-4" />
        )}
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-text-secondary">
          {isDark ? "Mode terang" : "Mode gelap"}
        </span>
      )}
    </button>
  );
};

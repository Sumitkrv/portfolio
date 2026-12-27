"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Dark mode"
      aria-pressed={hydrated ? resolvedTheme === "dark" : undefined}
      title="Toggle color theme"
      onClick={() =>
        setTheme(
          document.documentElement.classList.contains("dark")
            ? "light"
            : "dark",
        )
      }
    >
      <span aria-hidden="true" className="theme-icon">
        <Moon className="theme-icon-moon" />
        <Sun className="theme-icon-sun" />
      </span>
    </Button>
  );
}

"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";

// Adapted from Magic UI’s Animated Theme Toggler for next-themes.
export function AnimatedThemeToggler() {
  const { setTheme } = useTheme();

  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    const theme = document.documentElement.classList.contains("dark")
      ? "light"
      : "dark";
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(theme);
      return;
    }

    const { x, y, width, height } = event.currentTarget.getBoundingClientRect();
    const centerX = x + width / 2;
    const centerY = y + height / 2;
    const radius = Math.hypot(
      Math.max(centerX, innerWidth - centerX),
      Math.max(centerY, innerHeight - centerY),
    );
    const transition = document.startViewTransition(() =>
      flushSync(() => setTheme(theme)),
    );

    void transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${centerX}px ${centerY}px)`,
              `circle(${radius}px at ${centerX}px ${centerY}px)`,
            ],
          },
          {
            duration: 350,
            easing: "ease-out",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        /* A newer transition can interrupt an active one. */
      });
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="border-line bg-surface/70"
      aria-label="Toggle light and dark theme"
      onClick={toggleTheme}
    >
      <Moon aria-hidden="true" className="dark:hidden" />
      <Sun aria-hidden="true" className="hidden dark:block" />
    </Button>
  );
}

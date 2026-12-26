"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { inView } from "motion";
import { animate } from "motion/mini";

export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let stopAnimations: (() => void) | undefined;

    function syncMotion() {
      stopAnimations?.();
      if (preference.matches) return;

      const animations: ReturnType<typeof animate>[] = [];
      function reveal(element: Element) {
        const distance =
          element.getAttribute("data-reveal") === "entrance" ? 12 : 8;
        animations.push(
          animate(
            element,
            {
              opacity: [0.85, 1],
              transform: [`translateY(${distance}px)`, "translateY(0px)"],
            },
            {
              duration: 0.45,
              delay: Number(element.getAttribute("data-reveal-delay")),
              ease: "easeOut",
            },
          ),
        );
      }

      document.querySelectorAll('[data-reveal="entrance"]').forEach(reveal);
      const stopObserving = inView('[data-reveal="viewport"]', reveal, {
        amount: 0.12,
      });
      stopAnimations = () => {
        stopObserving();
        animations.forEach((animation) => animation.cancel());
      };
    }

    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => {
      preference.removeEventListener("change", syncMotion);
      stopAnimations?.();
    };
  }, [pathname]);

  return null;
}

"use client";

import { useEffect } from "react";

export function PageMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const elements = document.querySelectorAll('[data-reveal="viewport"]');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-reveal-active", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -16px 0px" },
    );

    function observeSections() {
      observer.disconnect();
      if (!preference.matches) {
        for (const element of elements) {
          if (!element.hasAttribute("data-reveal-active"))
            observer.observe(element);
        }
      }
    }

    observeSections();
    preference.addEventListener("change", observeSections);
    return () => {
      preference.removeEventListener("change", observeSections);
      observer.disconnect();
    };
  }, []);

  return null;
}

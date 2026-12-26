"use client";

import { useEffect, useRef } from "react";
import { scroll } from "motion";

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    return scroll((progress) => {
      element.style.transform = `scaleX(${progress})`;
    });
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-px origin-left bg-accent-strong/50 motion-reduce:hidden"
      style={{ transform: "scaleX(0)" }}
    />
  );
}

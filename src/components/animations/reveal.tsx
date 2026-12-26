import type { ReactNode } from "react";

export function Reveal({
  children,
  className,
  delay = 0,
  entrance = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  entrance?: boolean;
}) {
  return (
    <div
      className={className}
      data-reveal={entrance ? "entrance" : "viewport"}
      data-reveal-delay={delay}
    >
      {children}
    </div>
  );
}

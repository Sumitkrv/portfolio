import {
  ArrowDown,
  ArrowDownUp,
  ArrowLeftRight,
  ArrowRight,
} from "lucide-react";
import type { ProjectArchitecture } from "@/types/project";

export function ProjectDiagram({
  architecture,
}: {
  architecture: ProjectArchitecture;
}) {
  return (
    <figure className="mt-5 grid gap-5 rounded-panel border border-line bg-muted p-3.5 sm:p-5">
      {architecture.lanes.map(({ label, direction, steps }) => {
        const bidirectional = direction === "both";
        const Horizontal = bidirectional ? ArrowLeftRight : ArrowRight;
        const Vertical = bidirectional ? ArrowDownUp : ArrowDown;

        return (
          <div key={label ?? steps[0].title}>
            {label && (
              <p className="eyebrow mb-3 text-accent-strong">{label}</p>
            )}
            <ol role="list" className="grid gap-7 md:grid-cols-3">
              {steps.map(({ title, description }, index) => (
                <li
                  key={title}
                  className="relative min-w-0 rounded-control border border-line bg-surface p-3.5"
                >
                  <h3 className="text-sm font-extrabold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                  {index < steps.length - 1 && (
                    <span className="case-diagram-connector">
                      <span className="sr-only">
                        {bidirectional ? "Exchanges state with" : "Feeds into"}{" "}
                        {steps[index + 1].title}
                      </span>
                      <Vertical
                        aria-hidden="true"
                        className="size-4 md:hidden"
                      />
                      <Horizontal
                        aria-hidden="true"
                        className="hidden size-4 md:block"
                      />
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        );
      })}
      {architecture.note && (
        <figcaption className="border-t border-line pt-3 text-sm leading-relaxed text-muted-foreground">
          {architecture.note}
        </figcaption>
      )}
    </figure>
  );
}

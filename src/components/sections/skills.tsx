import Link from "next/link";
import {
  ArrowRight,
  Atom,
  Braces,
  BrainCircuit,
  CodeXml,
  Database,
  Server,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { TechnologyIcon } from "@/components/ui/technology-icon";
import { portfolio } from "@/data/portfolio";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";

const icons = {
  languages: Braces,
  frontend: Atom,
  backend: Server,
  infrastructure: Database,
  "machine-learning": BrainCircuit,
  tools: Wrench,
  fundamentals: CodeXml,
} as const;

const coreSkills = new Set<string>(portfolio.primarySkills);

export function Skills() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="border-b border-line"
    >
      <div className="site-shell section-spacing">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
          <h2 id="skills-heading" className="display-heading">
            Technical skills
          </h2>
          <ul
            role="list"
            aria-label="Skill labels"
            className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-muted-foreground"
          >
            <li className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-xs bg-accent-strong"
              />
              Core stack
            </li>
            <li className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-xs border border-line-strong"
              />
              Supporting skills
            </li>
          </ul>
        </Reveal>
        <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-2 lg:grid-cols-12">
          {skills.map((group, index) => {
            const { id, category, items } = group;
            const Icon = icons[id];
            const evidence = "evidence" in group ? group.evidence : undefined;
            const wide = id === "machine-learning" || id === "fundamentals";

            return (
              <Reveal
                key={id}
                delay={(index % 3) * 0.035}
                className={cn(
                  "min-w-0",
                  wide ? "lg:col-span-8" : "lg:col-span-4",
                  id === "fundamentals" && "sm:col-span-2",
                )}
              >
                <div className="flex h-full flex-col rounded-panel border border-line bg-surface p-4 sm:p-5">
                  <div className="mb-3.5 flex items-center gap-2.5">
                    <span className="icon-tile">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <h3 className="text-sm leading-snug font-extrabold sm:text-base">
                      {category}
                    </h3>
                  </div>
                  <ul role="list" className="flex flex-wrap gap-1.5">
                    {items.map((item) => {
                      const name = typeof item === "string" ? item : item.name;
                      const core = coreSkills.has(name);

                      return (
                        <li
                          key={name}
                          className={cn(
                            "inline-flex max-w-full flex-wrap items-center gap-x-1.5 rounded-control border px-2 py-1 text-xs leading-snug",
                            core
                              ? "border-accent-strong/30 bg-accent-wash font-bold text-foreground"
                              : "border-line bg-background font-semibold text-muted-foreground",
                          )}
                        >
                          {core && (
                            <span
                              aria-hidden="true"
                              className="size-1 rounded-xs bg-accent-strong"
                            />
                          )}
                          <TechnologyIcon technology={name} />
                          {name}
                          {core && (
                            <span className="sr-only"> (core stack)</span>
                          )}
                          {typeof item !== "string" && (
                            <span className="text-[.675rem] font-bold text-accent-strong">
                              ({item.level})
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {evidence && (
                    <Link
                      href={evidence.href}
                      className="mt-auto flex min-h-11 w-fit items-center gap-1.5 pt-1.5 text-xs font-bold text-accent-strong underline-offset-4 hover:underline"
                    >
                      {evidence.label}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0"
                      />
                    </Link>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

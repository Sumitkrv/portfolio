import {
  Atom,
  Braces,
  BrainCircuit,
  CodeXml,
  Database,
  Server,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/sections/section-label";
import { TagList } from "@/components/ui/tag-list";
import { skills } from "@/data/skills";

const icons = {
  "Programming languages": Braces,
  "Frontend development": Atom,
  "Backend development": Server,
  Databases: Database,
  "Machine learning": BrainCircuit,
  "Computer science fundamentals": CodeXml,
  "Developer tools": Wrench,
} as const;

export function Skills() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="border-b border-line"
    >
      <div className="site-shell section-spacing">
        <Reveal>
          <SectionLabel>Toolkit</SectionLabel>
          <h2 id="skills-heading" className="display-heading">
            Technical skills
          </h2>
        </Reveal>
        <div className="skills-grid mt-7 grid gap-3 sm:mt-9 sm:grid-cols-2 lg:grid-cols-12">
          {skills.map(({ category, items }, index) => {
            const Icon = icons[category];

            return (
              <Reveal
                key={category}
                delay={(index % 3) * 0.045}
                className="skill-cell min-w-0"
              >
                <div className="h-full rounded-xl border border-line bg-surface p-4 transition-colors hover:border-line-strong sm:p-5">
                  <div className="mb-3.5 flex items-center gap-2.5">
                    <span className="icon-tile size-8">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <h3 className="text-sm font-extrabold sm:text-base">
                      {category}
                    </h3>
                  </div>
                  <TagList items={items} />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

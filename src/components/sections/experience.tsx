import { BriefcaseBusiness } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/sections/section-label";
import { TagList } from "@/components/ui/tag-list";
import { internship } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-heading"
      className="border-b border-line bg-surface/45"
    >
      <div className="site-shell section-spacing">
        <Reveal>
          <SectionLabel>Internship</SectionLabel>
          <h2 id="experience-heading" className="display-heading">
            Experience
          </h2>
        </Reveal>
        <Reveal delay={0.07} className="mt-7 sm:mt-9">
          <ol className="timeline">
            <li className="relative pl-10 sm:pl-16">
              <span className="icon-tile absolute top-0 left-0">
                <BriefcaseBusiness aria-hidden="true" className="size-4" />
              </span>
              <article className="rounded-xl border border-line bg-surface p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-2">
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                      {internship.title}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-muted-foreground">
                      {internship.organization}
                    </p>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">
                    {internship.period}
                  </p>
                </div>
                <p className="mt-5 text-sm font-extrabold text-accent-strong">
                  {internship.product}
                </p>
                <ul className="feature-list mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {internship.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-5">
                  <TagList items={internship.stack} />
                </div>
              </article>
            </li>
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

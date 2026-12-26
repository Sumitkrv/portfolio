import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/sections/section-label";
import { portfolio } from "@/data/portfolio";

export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="border-b border-line"
    >
      <div className="site-shell section-spacing">
        <Reveal className="grid items-start gap-6 lg:grid-cols-[.78fr_1.22fr] lg:gap-14">
          <div>
            <SectionLabel>Background</SectionLabel>
            <h2 id="about-heading" className="display-heading">
              About me
            </h2>
          </div>
          <div className="min-w-0">
            <p className="max-w-[41rem] text-lg leading-relaxed font-semibold sm:text-xl">
              I’m an Electronics and Communication Engineering undergraduate at
              NSUT, graduating in {portfolio.graduation}. I’m interested in
              software engineering, especially building full-stack applications.
            </p>
            <p className="mt-3 max-w-[37rem] leading-relaxed text-muted-foreground">
              At Staqo, I worked on Presence360, an employee management
              application. In my own projects, I’ve explored real-time playback
              synchronization and how different machine learning models handle
              the same dataset. I practice data structures and algorithms
              regularly.
            </p>
            <div className="mt-6 flex items-start gap-3.5 rounded-xl border border-line bg-surface p-4 sm:p-5">
              <span className="icon-tile">
                <GraduationCap aria-hidden="true" className="size-[1.05rem]" />
              </span>
              <div>
                <p className="font-extrabold">{portfolio.institution}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {portfolio.degree} · Class of {portfolio.graduation}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

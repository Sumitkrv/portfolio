import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { portfolio } from "@/data/portfolio";

const textLink =
  "font-bold text-accent-strong underline decoration-accent-strong/35 underline-offset-3 hover:decoration-current";

export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="border-b border-line"
    >
      <div className="site-shell section-spacing grid items-start gap-6 md:grid-cols-[1.15fr_1fr] lg:gap-12 xl:gap-20">
        <Reveal>
          <h2 id="about-heading" className="display-heading">
            About me
          </h2>
          <div className="mt-4 max-w-[57ch] space-y-3 leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              I study electronics and communication engineering and build web
              applications. In{" "}
              <Link href="/projects/watch-party" className={textLink}>
                Watch Party
              </Link>
              , I worked on keeping video playback in sync across browsers.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="min-w-0">
          <section
            id="education"
            tabIndex={-1}
            aria-labelledby="education-heading"
            className="rounded-panel border border-line bg-surface"
          >
            <div className="p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="icon-tile">
                  <GraduationCap aria-hidden="true" className="size-[1.1rem]" />
                </span>
                <h2
                  id="education-heading"
                  className="text-xl font-extrabold tracking-tight sm:text-2xl"
                >
                  Education
                </h2>
              </div>
              <h3 className="mt-4 text-base leading-snug font-extrabold sm:text-lg">
                {portfolio.institution} ({portfolio.institutionShort})
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {portfolio.qualification} in {portfolio.degree}
              </p>
            </div>
            <dl className="flex items-baseline justify-between gap-3 border-t border-line px-4 py-3 sm:px-6">
              <dt className="text-xs font-bold text-muted-foreground sm:text-sm">
                Graduation year
              </dt>
              <dd className="text-xl font-extrabold text-accent-strong tabular-nums">
                <time dateTime={portfolio.graduation}>
                  {portfolio.graduation}
                </time>
              </dd>
            </dl>
          </section>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowUpRight, Trophy } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { GitHubActivity } from "@/components/sections/github-activity";
import { Button } from "@/components/ui/button";
import { code360Profile, portfolio, socialLinks } from "@/data/portfolio";

export function Coding() {
  const { hackathon } = portfolio;

  return (
    <section
      id="coding"
      tabIndex={-1}
      aria-labelledby="coding-heading"
      className="border-b border-line"
    >
      <div className="site-shell section-spacing">
        <Reveal>
          <h2 id="coding-heading" className="display-heading">
            Coding activity
          </h2>
        </Reveal>
        <div className="mt-5 grid gap-3.5 md:grid-cols-[.85fr_1.15fr] sm:mt-7">
          <Reveal className="min-w-0">
            <article
              aria-labelledby="coding-practice-heading"
              className="flex h-full flex-col rounded-panel border border-line border-t-2 border-t-accent-strong bg-surface"
            >
              <div className="p-4 sm:p-5">
                <h3
                  id="coding-practice-heading"
                  className="text-base font-extrabold"
                >
                  Data structures &amp; algorithms
                </h3>
                <p className="coding-number mt-4 font-extrabold text-accent-strong tabular-nums">
                  {portfolio.solved}
                </p>
                <p className="mt-2 text-sm font-bold text-muted-foreground">
                  Problems solved across coding platforms
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    ["LeetCode", socialLinks.LeetCode],
                    ["Code360", code360Profile],
                  ].map(([name, href]) => (
                    <Button key={name} asChild variant="outline">
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${name} profile`}
                      >
                        {name} <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  ))}
                </div>
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line px-4 py-3 sm:px-5">
                <p className="flex min-w-0 items-center gap-2 text-sm font-bold">
                  <Trophy
                    aria-hidden="true"
                    className="size-4 shrink-0 text-accent-strong"
                  />
                  {hackathon.name} {hackathon.result.toLowerCase()}
                </p>
                <time
                  className="text-xs text-muted-foreground"
                  dateTime={hackathon.date}
                >
                  {hackathon.label}
                </time>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.06} className="min-w-0">
            <GitHubActivity profile={socialLinks.GitHub} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

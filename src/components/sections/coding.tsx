import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/sections/section-label";
import { Button } from "@/components/ui/button";
import { portfolio, socialLinks } from "@/data/portfolio";

export function Coding() {
  return (
    <section
      id="coding"
      tabIndex={-1}
      aria-labelledby="coding-heading"
      className="border-b border-line"
    >
      <div className="site-shell section-spacing">
        <Reveal className="coding-panel grid items-center gap-7 overflow-hidden rounded-xl border border-line p-5 sm:p-9 md:grid-cols-[1fr_auto] lg:p-11">
          <div>
            <SectionLabel>Coding practice</SectionLabel>
            <h2 id="coding-heading" className="display-heading">
              Problem solving
            </h2>
            <p className="mt-3 max-w-[28rem] leading-relaxed text-muted-foreground">
              I practice data structures and algorithms to get better at
              breaking down problems and choosing the right approach.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <a
                href={socialLinks.LeetCode}
                target="_blank"
                rel="noopener noreferrer"
              >
                LeetCode profile <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
          <div className="min-w-0 border-t border-line pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-10 lg:pl-16">
            <p className="coding-number font-extrabold text-accent-strong">
              {portfolio.solved}
            </p>
            <p className="mt-2 font-mono text-sm text-muted-foreground">
              DSA problems solved
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

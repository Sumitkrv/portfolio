import {
  ArrowDown,
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Database,
  Download,
  Mail,
  Monitor,
  Radio,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { SocialLinks } from "@/components/layout/social-links";
import { Button } from "@/components/ui/button";
import { internship } from "@/data/experience";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { emailHref } from "@/lib/site";

const watchParty = projects.find((project) => project.slug === "watch-party");
const playbackFlow = [
  {
    icon: Monitor,
    title: "React browser client",
    detail: "Sends play, pause, and seek events.",
  },
  {
    icon: Radio,
    title: "Express + Socket.IO",
    detail: "Checks permissions and broadcasts playback updates.",
  },
  {
    icon: Database,
    title: "Shared room state",
    detail: "Keeps one playback timeline for everyone in the room.",
  },
];

function WatchPartyFlow() {
  if (!watchParty) return null;

  return (
    <aside
      aria-labelledby="hero-project-heading"
      className="system-panel rounded-panel border border-line bg-surface"
    >
      <div className="px-4 pt-5 pb-4 sm:px-6 sm:pt-6">
        <p className="eyebrow mb-2 text-accent-strong">{watchParty.title}</p>
        <h2
          id="hero-project-heading"
          className="text-xl leading-tight font-extrabold tracking-tight sm:text-2xl"
        >
          How playback stays in sync
        </h2>
      </div>
      <ol
        role="list"
        className="mx-4 rounded-control border border-line bg-muted/65 px-3 py-3 sm:mx-6 sm:px-4"
      >
        {playbackFlow.map(({ icon: Icon, title, detail }, index) => (
          <li key={title}>
            {index > 0 && (
              <div aria-hidden="true" className="system-connector">
                <ArrowDownUp className="size-3" />
              </div>
            )}
            <div className="flex items-center gap-3 rounded-control border border-line bg-surface px-3 py-2.5">
              <Icon
                aria-hidden="true"
                className="size-[1.15rem] shrink-0 text-accent-strong"
              />
              <div className="min-w-0">
                <p className="text-sm leading-snug font-extrabold">{title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {detail}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <Link
        href={`/projects/${watchParty.slug}`}
        prefetch={false}
        className="mx-4 my-2 flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-accent-strong underline-offset-4 hover:underline sm:mx-6"
      >
        Read the case study{" "}
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </Link>
    </aside>
  );
}

export function Hero({ resumeHref }: { resumeHref?: string }) {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-line">
      <div className="site-shell hero-layout">
        <div className="min-w-0">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-2.5 text-accent-strong sm:mb-5">
              <span
                aria-hidden="true"
                className="h-px w-5 shrink-0 bg-current"
              />
              {portfolio.availability}
            </p>
            <h1 id="hero-heading" className="hero-title font-extrabold">
              {portfolio.name}
            </h1>
            <p className="mt-4 max-w-[35rem] text-xl leading-snug font-extrabold tracking-tight text-balance sm:text-[1.55rem]">
              Full-Stack {portfolio.title}
            </p>
            <p className="mt-3 max-w-[32rem] text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              Final-year {portfolio.qualification} student at{" "}
              {portfolio.institutionShort}, graduating in {portfolio.graduation}
              . At Staqo, I built features for the Presence360 employee
              management app.
            </p>
            <p className="mt-2 text-sm leading-relaxed font-semibold text-muted-foreground">
              {portfolio.primarySkills.join(" · ")}
            </p>
          </div>
          <Reveal entrance delay={0.07}>
            <div className="mt-5 flex flex-wrap gap-2.5 max-[359px]:gap-2 max-[359px]:[&>[data-slot=button]]:px-2 max-[359px]:[&>[data-slot=button]]:text-xs sm:mt-6">
              {resumeHref && (
                <Button asChild size="large">
                  <a href={resumeHref} download={portfolio.resumeDownloadName}>
                    <Download aria-hidden="true" /> Download Resume
                  </a>
                </Button>
              )}
              <Button
                asChild
                size="large"
                variant={resumeHref ? "outline" : "default"}
              >
                <a href="#projects">
                  View Projects <ArrowDown aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 sm:gap-x-5">
              <SocialLinks label="Hero social profiles" />
              <a
                href={emailHref}
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-accent-strong sm:text-sm"
              >
                <Mail className="size-3.5" aria-hidden="true" /> Email
              </a>
              {resumeHref && (
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View resume (PDF)"
                  className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-accent-strong sm:text-sm"
                >
                  View resume{" "}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>
          <ul role="list" aria-label="Career highlights" className="hero-proof">
            <li>
              <a href="#coding" className="group hero-proof-link">
                <CodeXml
                  aria-hidden="true"
                  className="size-4 shrink-0 text-accent-strong"
                />
                <span>
                  <span className="block font-extrabold tabular-nums group-hover:text-accent-strong">
                    {portfolio.solved}
                  </span>
                  <span className="block text-xs leading-snug text-muted-foreground">
                    DSA problems solved
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="ml-auto hidden size-3.5 shrink-0 text-muted-foreground group-hover:text-accent-strong sm:block"
                />
              </a>
            </li>
            <li>
              <a href="#experience" className="group hero-proof-link">
                <BriefcaseBusiness
                  aria-hidden="true"
                  className="size-4 shrink-0 text-accent-strong"
                />
                <span>
                  <span className="block font-extrabold group-hover:text-accent-strong">
                    {internship.title}
                  </span>
                  <span className="block text-xs leading-snug text-muted-foreground">
                    {internship.organization}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="ml-auto hidden size-3.5 shrink-0 text-muted-foreground group-hover:text-accent-strong sm:block"
                />
              </a>
            </li>
          </ul>
        </div>
        <Reveal entrance delay={0.12} className="min-w-0">
          <WatchPartyFlow />
        </Reveal>
      </div>
    </section>
  );
}

import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Download,
  GraduationCap,
  Mail,
  Terminal,
} from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SocialLinks } from "@/components/layout/social-links";
import { Button } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";
import { emailHref } from "@/lib/site";

const highlights = [
  {
    icon: GraduationCap,
    value: portfolio.institutionShort,
    label: `Class of ${portfolio.graduation}`,
    href: "#about",
  },
  {
    icon: BriefcaseBusiness,
    value: "Staqo Software",
    label: "Web development internship",
    href: "#experience",
  },
  {
    icon: CodeXml,
    value: portfolio.solved,
    label: "DSA problems solved",
    href: "#coding",
  },
];

function DeveloperTerminal() {
  return (
    <div
      className="terminal-stage relative grid min-w-0 place-items-center p-4 sm:p-8 lg:p-12"
      aria-hidden="true"
    >
      <span className="terminal-corner top-0 left-0" />
      <span className="terminal-corner top-0 right-0" />
      <span className="terminal-corner bottom-0 left-0" />
      <span className="terminal-corner right-0 bottom-0" />
      <div className="terminal-window relative w-full max-w-[26rem] overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex h-11 items-center justify-between gap-2 border-b border-line bg-muted/55 px-3.5 sm:px-4">
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-[#e48191]" />
            <span className="size-2 rounded-full bg-[#d4a777]" />
            <span className="size-2 rounded-full bg-[#70af9d]" />
          </span>
          <span className="font-mono text-[.68rem] text-muted-foreground">
            developer.ts
          </span>
          <Terminal className="size-3.5 text-muted-foreground" />
        </div>
        <div className="terminal-code px-3.5 py-5 sm:px-5 sm:py-6">
          <div>
            <span className="terminal-keyword">const</span> developer = {"{"}
          </div>
          <div className="pl-[1.2em]">
            name:{" "}
            <span className="terminal-string">
              &quot;{portfolio.name}&quot;
            </span>
            ,
          </div>
          <div className="pl-[1.2em]">
            role:{" "}
            <span className="terminal-string">
              &quot;{portfolio.title}&quot;
            </span>
            ,
          </div>
          <div className="pl-[1.2em]">focus: [</div>
          <div className="pl-[2.4em]">
            <span className="terminal-string">
              &quot;Full-stack development&quot;
            </span>
            ,
          </div>
          <div className="pl-[2.4em]">
            <span className="terminal-string">
              &quot;Machine learning&quot;
            </span>
            ,
          </div>
          <div className="pl-[1.2em]">],</div>
          <div>
            {"};"}{" "}
            <span className="ml-0.5 inline-block h-[.85em] w-[.48em] bg-accent-strong/65 align-[-.08em]" />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line px-3.5 py-2.5 font-mono text-[.625rem] text-muted-foreground sm:px-4">
          <span className="inline-flex items-center gap-1.5">
            <CodeXml className="size-3 text-accent-strong" /> TypeScript
          </span>
          <span>UTF-8</span>
        </div>
      </div>
    </div>
  );
}

export function Hero({ resumeHref }: { resumeHref?: string }) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero relative isolate border-b border-line"
    >
      <div className="site-shell">
        <div className="hero-layout grid items-center gap-9 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
          <div className="min-w-0">
            <Reveal entrance>
              <p className="availability mb-5 inline-flex max-w-full items-center gap-2.5 rounded-md border px-2.5 py-1.5 font-mono text-[.675rem] sm:mb-6 sm:text-[.72rem]">
                <span
                  className="size-1.5 shrink-0 rounded-full bg-current"
                  aria-hidden="true"
                />
                {portfolio.availability}
              </p>
              <h1 id="hero-heading" className="hero-title font-extrabold">
                {portfolio.name}
                <span className="text-accent-strong" aria-hidden="true">
                  .
                </span>
              </h1>
            </Reveal>
            <Reveal entrance delay={0.08}>
              <p className="mt-5 text-lg font-extrabold tracking-tight sm:text-xl">
                {portfolio.title}
              </p>
              <p className="mt-2.5 max-w-[30rem] text-sm leading-relaxed text-muted-foreground sm:text-base">
                {portfolio.summary}
              </p>
            </Reveal>
            <Reveal entrance delay={0.15}>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {resumeHref && (
                  <Button asChild>
                    <a
                      href={resumeHref}
                      download={portfolio.resumeDownloadName}
                    >
                      <Download aria-hidden="true" /> Download Resume
                    </a>
                  </Button>
                )}
                <Button asChild variant={resumeHref ? "outline" : "default"}>
                  <a href="#projects">
                    View Projects <ArrowDown aria-hidden="true" />
                  </a>
                </Button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-4">
                <a
                  href={emailHref}
                  className="inline-flex min-h-11 min-w-0 max-w-full items-center gap-2 text-sm font-bold text-muted-foreground hover:text-accent-strong"
                >
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                  <span className="wrap-anywhere">{portfolio.email}</span>
                </a>
                <SocialLinks />
              </div>
            </Reveal>
          </div>
          <Reveal entrance delay={0.12} className="hidden min-w-0 lg:block">
            <DeveloperTerminal />
          </Reveal>
        </div>
        <ul
          role="list"
          aria-label="Career highlights"
          className="grid border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-line"
        >
          {highlights.map(({ icon: Icon, value, label, href }) => (
            <li key={href} className="hero-highlight min-w-0">
              <a
                href={href}
                className="group flex min-h-11 min-w-0 items-center gap-3 py-3 sm:py-5"
              >
                <span className="icon-tile">
                  <Icon aria-hidden="true" className="size-[1.05rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-muted-foreground">
                    {label}
                  </span>
                  <span className="mt-0.5 block text-base font-extrabold tracking-tight group-hover:text-accent-strong">
                    {value}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto size-3.5 shrink-0 text-muted-foreground group-hover:text-accent-strong sm:mr-4"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

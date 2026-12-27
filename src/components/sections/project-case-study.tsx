import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import type { ReactNode } from "react";
import { ProjectActions } from "@/components/sections/project-actions";
import { ProjectArt } from "@/components/sections/project-art";
import { ProjectDiagram } from "@/components/sections/project-diagram";
import { ClassificationResults } from "@/components/sections/project-results";
import { TagList } from "@/components/ui/tag-list";
import type { Project } from "@/types/project";

function SourceLink({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="case-source"
    >
      {label} <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
    </a>
  );
}

function CaseStudySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      className="case-section"
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-heading`}
    >
      <h2 id={`${id}-heading`} className="case-heading">
        {title}
      </h2>
      {children}
    </section>
  );
}

function ExplanationList({ items }: { items: Project["implementation"] }) {
  return (
    <div className="mt-4 divide-y divide-line border-y border-line">
      {items.map(({ title, description }) => (
        <div key={title} className="py-3.5 first:pt-4 last:pb-4">
          <h3 className="font-extrabold">{title}</h3>
          <p className="case-prose mt-1.5">{description}</p>
        </div>
      ))}
    </div>
  );
}

export function ProjectCaseStudy({
  project,
  otherProject,
}: {
  project: Project;
  otherProject?: Pick<Project, "slug" | "title">;
}) {
  const { architecture, contributions, research, results } = project;
  const [cover, ...screenshots] = project.screenshots;
  const sections = [
    { id: "overview", label: "Overview" },
    ...(contributions
      ? [{ id: "contributions", label: "My contributions" }]
      : []),
    { id: "architecture", label: "Architecture" },
    { id: "implementation", label: "Implementation" },
    { id: "challenges", label: "Engineering challenges" },
    ...(screenshots.length
      ? [{ id: "screenshots", label: "Screenshots" }]
      : []),
    ...(results
      ? [
          {
            id: "results",
            label: results.classification
              ? "Offline results"
              : "Testing evidence",
          },
        ]
      : []),
    { id: "limitations", label: "Limitations" },
  ];

  return (
    <article className="site-shell pt-4 pb-12 sm:pt-6 sm:pb-16">
      <Link href="/#projects" prefetch={false} className="case-back">
        <ArrowLeft aria-hidden="true" className="size-4" /> All projects
      </Link>
      <div className="case-masthead">
        <div className="min-w-0">
          <p className="eyebrow mb-3 text-accent-strong">{project.category}</p>
          <h1 className="case-title">{project.title}</h1>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            {project.description}
          </p>
          {project.disclaimer && (
            <p className="mt-4 flex items-start gap-2 border-s-2 border-accent-strong bg-accent-wash px-3 py-2 text-sm leading-relaxed font-semibold">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-accent-strong"
              />
              {project.disclaimer}
            </p>
          )}
          <div className="mt-5">
            <ProjectActions project={project} detail />
            {project.demo && project.demoNote && (
              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
                {project.demoNote}
              </p>
            )}
          </div>
        </div>
        <ProjectArt screenshot={cover} projectSlug={project.slug} />
      </div>

      <div className="case-layout">
        <aside className="case-rail">
          <nav aria-label="Case study sections">
            <p className="eyebrow text-muted-foreground">On this page</p>
            <ul role="list" className="case-toc mt-2">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <Link href={`#${id}`} prefetch={false}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="min-w-0">
          <CaseStudySection id="overview" title="Project overview">
            <p className="case-prose">{project.overview}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-panel border border-line bg-surface p-4">
                <h3 className="text-sm font-extrabold">Problem statement</h3>
                <p className="case-prose mt-2">{project.problem}</p>
              </div>
              <div className="rounded-panel border border-line bg-surface p-4">
                <h3 className="text-sm font-extrabold">Proposed solution</h3>
                <p className="case-prose mt-2">{project.solution}</p>
              </div>
            </div>
            <h3 className="mt-5 font-extrabold">Key features</h3>
            <ul
              role="list"
              className="case-prose feature-list mt-2 space-y-1.5"
            >
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </CaseStudySection>

          {contributions && (
            <CaseStudySection
              id="contributions"
              title="My individual contributions"
            >
              <ul role="list" className="case-prose feature-list space-y-2">
                {contributions.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <SourceLink {...contributions.source} />
              {project.credit && (
                <p className="case-prose mt-1">
                  Project documentation credit{" "}
                  <SourceLink
                    label={project.credit.name}
                    url={project.credit.url}
                  />
                </p>
              )}
            </CaseStudySection>
          )}

          <CaseStudySection id="architecture" title={architecture.title}>
            <p className="case-prose">{architecture.description}</p>
            <h3 className="mt-4 mb-2 text-sm font-extrabold">
              Technology stack
            </h3>
            <TagList items={project.stack} />
            <ProjectDiagram architecture={architecture} />
            {architecture.source && <SourceLink {...architecture.source} />}
          </CaseStudySection>

          <CaseStudySection
            id="implementation"
            title="Technical implementation"
          >
            {research?.dataset && (
              <div className="rounded-panel border border-line bg-surface p-4">
                <h3 className="text-sm font-extrabold">
                  Dataset and training split
                </h3>
                <p className="case-prose mt-2">{research.methodology}</p>
                {research.dataset.url ? (
                  <SourceLink
                    label={research.dataset.name}
                    url={research.dataset.url}
                  />
                ) : (
                  <p className="case-prose mt-2">{research.dataset.name}</p>
                )}
              </div>
            )}
            <ExplanationList items={project.implementation} />
            {research?.source && <SourceLink {...research.source} />}
          </CaseStudySection>

          <CaseStudySection
            id="challenges"
            title="Engineering challenges and solutions"
          >
            <ExplanationList items={project.challenges} />
          </CaseStudySection>

          {screenshots.length > 0 && (
            <CaseStudySection
              id="screenshots"
              title="Screenshots and demonstrations"
            >
              <div className="grid gap-4">
                {screenshots.map((screenshot) => (
                  <ProjectArt
                    key={screenshot.src}
                    screenshot={screenshot}
                    variant="gallery"
                  />
                ))}
              </div>
            </CaseStudySection>
          )}

          {results && (
            <CaseStudySection
              id="results"
              title={
                results.classification
                  ? "Offline model evaluation"
                  : "Testing evidence"
              }
            >
              <p className="case-prose">{results.description}</p>
              {results.checks && <ExplanationList items={results.checks} />}
              {results.classification && (
                <ClassificationResults results={results.classification} />
              )}
              <SourceLink {...results.source} />
            </CaseStudySection>
          )}

          <CaseStudySection
            id="limitations"
            title="Limitations and future improvements"
          >
            <ExplanationList items={project.limitations} />
          </CaseStudySection>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
            <ProjectActions project={project} detail />
            {otherProject && (
              <Link
                href={`/projects/${otherProject.slug}`}
                className="case-back"
              >
                {otherProject.title}{" "}
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

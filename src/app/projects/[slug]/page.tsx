import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/animations/reveal";
import { ProjectActions } from "@/components/sections/project-actions";
import { ProjectArt } from "@/components/sections/project-art";
import { ProjectStack } from "@/components/sections/project-stack";
import { SectionLabel } from "@/components/sections/section-label";
import { Button } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { absoluteSiteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const sectionHeading = "text-2xl font-extrabold tracking-tight sm:text-3xl";
const prose = "leading-relaxed text-muted-foreground";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = await getProject(params);
  return pageMetadata({
    title: `${project.title} | ${portfolio.name}`,
    description: project.description,
    path: `/projects/${project.slug}`,
    shareImage: `/share-image/${project.slug}`,
    imageAlt: `${project.title} case study on ${portfolio.name}’s portfolio`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);
  const { architecture, research } = project;
  const [cover, ...screenshots] = project.screenshots;
  const otherProject = projects.find(({ slug }) => slug !== project.slug);
  const projectUrl = absoluteSiteUrl(`/projects/${project.slug}`);
  const projectsUrl = absoluteSiteUrl("/#projects");

  return (
    <article className="site-shell pt-7 pb-14 sm:pt-10 sm:pb-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareSourceCode",
              name: project.title,
              description: project.description,
              url: projectUrl,
              codeRepository: project.repository,
              image: absoluteSiteUrl(cover.src),
            },
            ...(projectsUrl && projectUrl
              ? [
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Projects",
                        item: projectsUrl,
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: project.title,
                        item: projectUrl,
                      },
                    ],
                  },
                ]
              : []),
          ],
        }}
      />
      <Link
        href="/#projects"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-muted-foreground hover:text-accent-strong"
      >
        <ArrowLeft aria-hidden="true" className="size-4" /> All projects
      </Link>

      <Reveal
        entrance
        className="mt-5 grid items-end gap-5 sm:mt-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-10"
      >
        <div>
          <SectionLabel>{project.category}</SectionLabel>
          <h1 className="display-heading">{project.title}</h1>
          <p className={cn(prose, "mt-4 max-w-[42rem] text-base sm:text-lg")}>
            {project.description}
          </p>
          <div className="mt-5">
            <ProjectActions project={project} detail />
          </div>
        </div>
        <section
          aria-labelledby="stack-heading"
          className="min-w-0 rounded-xl border border-line bg-surface p-4 sm:p-5 lg:justify-self-end"
        >
          <h2 id="stack-heading" className="mb-2.5 text-sm font-extrabold">
            Technology stack
          </h2>
          <ProjectStack items={project.stack} />
        </section>
      </Reveal>

      <Reveal entrance delay={0.1} className="mt-6 sm:mt-8">
        <ProjectArt screenshot={cover} projectSlug={project.slug} />
      </Reveal>

      <div className="mt-9 space-y-9 sm:mt-12 sm:space-y-12">
        <section aria-labelledby="overview-heading">
          <h2 id="overview-heading" className={sectionHeading}>
            Project overview
          </h2>
          <p className={cn(prose, "mt-3 max-w-[53rem]")}>{project.overview}</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
              <h3 className="font-extrabold">Problem statement</h3>
              <p className={cn(prose, "mt-2 text-sm")}>{project.problem}</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
              <h3 className="font-extrabold">Solution</h3>
              <p className={cn(prose, "mt-2 text-sm")}>{project.solution}</p>
            </div>
          </div>
        </section>

        {architecture && (
          <section
            aria-labelledby="architecture-heading"
            className="border-t border-line pt-7 sm:pt-9"
          >
            <h2 id="architecture-heading" className={sectionHeading}>
              {architecture.title}
            </h2>
            <p className={cn(prose, "mt-3 max-w-[51rem]")}>
              {architecture.description}
            </p>
            <ol role="list" className="mt-5 grid gap-3 md:grid-cols-3 md:gap-5">
              {architecture.steps.map(({ title, description }, index) => (
                <li
                  key={title}
                  className="relative min-w-0 rounded-xl border border-line bg-surface p-4 sm:p-5"
                >
                  <h3 className="font-extrabold">{title}</h3>
                  <p className={cn(prose, "mt-2 text-sm")}>{description}</p>
                  {index < architecture.steps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute top-1/2 -right-[1.15rem] hidden size-4 -translate-y-1/2 text-accent-strong md:block"
                    />
                  )}
                </li>
              ))}
            </ol>
            {architecture.source && (
              <a
                href={architecture.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-accent-strong underline-offset-4 hover:underline"
              >
                {architecture.source.label}{" "}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            )}
          </section>
        )}

        <div className="grid gap-7 border-t border-line pt-7 sm:pt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-10">
          <section aria-labelledby="features-heading">
            <h2 id="features-heading" className={sectionHeading}>
              Key features
            </h2>
            <ul
              role="list"
              className={cn(
                prose,
                "feature-list mt-4 space-y-2.5 text-sm sm:text-base",
              )}
            >
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="implementation-heading">
            <h2 id="implementation-heading" className={sectionHeading}>
              Technical implementation
            </h2>
            <div className="mt-4 divide-y divide-line rounded-xl border border-line bg-surface">
              {project.implementation.map(({ title, description }) => (
                <div key={title} className="p-4 sm:p-5">
                  <h3 className="font-extrabold">{title}</h3>
                  <p className={cn(prose, "mt-2 text-sm")}>{description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {project.outcomes && (
          <section
            aria-labelledby="outcomes-heading"
            className="border-t border-line pt-7 sm:pt-9"
          >
            <h2 id="outcomes-heading" className={sectionHeading}>
              Outcomes
            </h2>
            <p className={cn(prose, "mt-3 max-w-[45rem]")}>
              {project.outcomes}
            </p>
          </section>
        )}

        {research && (
          <section
            aria-labelledby="research-heading"
            className="space-y-3 border-t border-line pt-7 sm:pt-9"
          >
            <h2 id="research-heading" className={sectionHeading}>
              Data and evaluation
            </h2>
            {research.methodology && (
              <p className={cn(prose, "max-w-[50rem]")}>
                {research.methodology}
              </p>
            )}
            {research.dataset && (
              <p className="text-sm text-muted-foreground">
                Dataset ·{" "}
                {research.dataset.url ? (
                  <a
                    href={research.dataset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-accent-strong underline underline-offset-4"
                  >
                    {research.dataset.name}
                  </a>
                ) : (
                  research.dataset.name
                )}
              </p>
            )}
            {research.metrics && (
              <dl className="flex flex-wrap gap-3">
                {research.metrics.map(({ label, value }) => (
                  <div
                    key={label}
                    className="rounded-lg border border-line bg-surface p-4"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="text-2xl font-extrabold">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {research.figures?.map((figure) => (
              <ProjectArt
                key={figure.src}
                variant="gallery"
                screenshot={figure}
              />
            ))}
          </section>
        )}

        {screenshots.length > 0 && (
          <section
            aria-labelledby="screenshots-heading"
            className="border-t border-line pt-7 sm:pt-9"
          >
            <h2 id="screenshots-heading" className={sectionHeading}>
              More screenshots
            </h2>
            <div
              className={cn(
                "mt-4 grid items-start gap-4",
                screenshots.length > 1 ? "md:grid-cols-2" : "max-w-[42rem]",
              )}
            >
              {screenshots.map((screenshot) => (
                <ProjectArt
                  key={screenshot.src}
                  screenshot={screenshot}
                  variant="gallery"
                />
              ))}
            </div>
          </section>
        )}

        {project.credit && (
          <p className="text-sm text-muted-foreground">
            Project documentation credits{" "}
            <a
              href={project.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-accent-strong underline underline-offset-4"
            >
              {project.credit.name}
            </a>
            .
          </p>
        )}

        {otherProject && (
          <div className="border-t border-line pt-5">
            <Button asChild variant="outline">
              <Link
                href={`/projects/${otherProject.slug}`}
                className="max-w-full whitespace-normal"
              >
                {otherProject.title} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}

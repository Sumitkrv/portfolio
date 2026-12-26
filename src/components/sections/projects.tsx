import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { ProjectActions } from "@/components/sections/project-actions";
import { ProjectArt } from "@/components/sections/project-art";
import { ProjectStack } from "@/components/sections/project-stack";
import { SectionLabel } from "@/components/sections/section-label";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
      className="border-b border-line"
    >
      <div className="site-shell section-spacing projects-section">
        <Reveal>
          <SectionLabel>Selected work</SectionLabel>
          <h2 id="projects-heading" className="display-heading">
            Featured projects
          </h2>
        </Reveal>
        <div className="mt-7 grid gap-4 sm:mt-8 lg:gap-5">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08} className="min-w-0">
              <article
                aria-labelledby={`${project.slug}-title`}
                className={cn(
                  "project-card grid min-w-0 overflow-hidden rounded-xl border border-line bg-surface",
                  project.featured && "project-card-featured",
                )}
              >
                <div className="min-w-0 self-center p-4 sm:p-7 xl:p-8">
                  {project.featured && (
                    <p className="project-featured-label eyebrow mb-3 text-accent-strong">
                      Featured project
                    </p>
                  )}
                  <p className="eyebrow text-muted-foreground">
                    {project.category}
                  </p>
                  <h3
                    id={`${project.slug}-title`}
                    className="project-card-title mt-2 font-extrabold"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-[35rem] text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {project.description}
                  </p>
                  <ul
                    role="list"
                    className="feature-list my-4 space-y-1.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    {project.features.slice(0, 2).map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <ProjectStack items={project.stack} />
                  <div className="mt-5">
                    <ProjectActions project={project} />
                  </div>
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  prefetch={false}
                  aria-label={`Preview ${project.title}`}
                  className="project-preview-link relative grid min-w-0 border-t border-line"
                >
                  <ProjectArt
                    screenshot={project.screenshots[0]}
                    projectSlug={project.slug}
                    variant="card"
                  />
                  <span aria-hidden="true" className="project-preview-arrow">
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Reveal } from "@/components/animations/reveal";
import { ProjectActions } from "@/components/sections/project-actions";
import { ProjectArt } from "@/components/sections/project-art";
import { TagList } from "@/components/ui/tag-list";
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
      <div className="site-shell section-spacing pt-10 sm:pt-12">
        <Reveal>
          <h2 id="projects-heading" className="display-heading">
            Selected projects
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-5 sm:mt-8 lg:gap-6">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08} className="min-w-0">
              <article
                aria-labelledby={`${project.slug}-title`}
                className={cn(
                  "project-card grid min-w-0 overflow-hidden rounded-panel border border-line bg-surface",
                  project.featured && "project-card-featured",
                )}
              >
                <div className="min-w-0 self-center p-4 sm:p-6 lg:p-7 xl:p-8">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {project.featured && (
                      <p className="eyebrow text-accent-strong">
                        Flagship project
                      </p>
                    )}
                    <p className="eyebrow text-muted-foreground">
                      {project.category}
                    </p>
                  </div>
                  <h3
                    id={`${project.slug}-title`}
                    className="project-card-title mt-2 font-extrabold"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {project.description}
                  </p>
                  <p className="my-4 max-w-[49ch] border-s-2 border-accent-strong ps-3 text-sm leading-relaxed font-bold">
                    {project.cardFocus}
                  </p>
                  <TagList items={project.stack.slice(0, 4)} />
                  <div className="mt-5">
                    <ProjectActions project={project} />
                  </div>
                </div>
                <div className="project-card-media grid min-w-0 border-t border-line">
                  <ProjectArt
                    screenshot={project.screenshots[0]}
                    projectSlug={project.slug}
                    variant="card"
                    preview={{
                      href: `/projects/${project.slug}`,
                      label: `Preview ${project.title}`,
                    }}
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

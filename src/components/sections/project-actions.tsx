import Link from "next/link";
import { ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/project";

export function ProjectActions({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {!detail && (
        <Button asChild>
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View case study for ${project.title}`}
          >
            View case study <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      )}
      {project.demo && (
        <Button asChild variant={detail ? "default" : "outline"}>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
          >
            Live demo <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      )}
      {project.repository && (
        <Button
          asChild
          variant={
            detail && !project.demo
              ? "default"
              : project.demo
                ? "ghost"
                : "outline"
          }
        >
          <a
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
          >
            <GitBranch aria-hidden="true" /> GitHub
          </a>
        </Button>
      )}
    </div>
  );
}

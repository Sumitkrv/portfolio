import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ProjectScreenshot } from "@/types/project";

const imageSizes = {
  card: "(max-width: 63.99rem) 90vw, (max-width: 75rem) 52vw, 37rem",
  cover: "(max-width: 75rem) 92vw, 68rem",
  gallery: "(max-width: 47.99rem) 92vw, 42rem",
} as const;

export function ProjectArt({
  screenshot,
  variant = "cover",
  projectSlug,
}: {
  screenshot: ProjectScreenshot;
  variant?: keyof typeof imageSizes;
  projectSlug?: string;
}) {
  return (
    <figure
      className={cn("project-preview", `project-preview-${variant}`)}
      data-project={projectSlug}
    >
      <div className="project-image-frame">
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          sizes={imageSizes[variant]}
          className="project-image"
        />
      </div>
      {screenshot.caption && (
        <figcaption
          className={variant === "card" ? "sr-only" : "project-preview-caption"}
        >
          {screenshot.caption}
        </figcaption>
      )}
    </figure>
  );
}

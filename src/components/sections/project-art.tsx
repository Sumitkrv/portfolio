import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectScreenshot } from "@/types/project";

const imageSizes = {
  card: "(max-width: 63.99rem) 87vw, (max-width: 79rem) 51vw, 39rem",
  cover:
    "(max-width: 25rem) calc(100vw - 3.5rem), (max-width: 55.99rem) 86vw, (max-width: 79rem) 44vw, 35rem",
  gallery: "(max-width: 49rem) 90vw, 44rem",
} as const;

export function ProjectArt({
  screenshot,
  variant = "cover",
  projectSlug,
  preview,
}: {
  screenshot: ProjectScreenshot;
  variant?: keyof typeof imageSizes;
  projectSlug?: string;
  preview?: { href: string; label: string };
}) {
  const image = (
    <Image
      src={screenshot.src}
      alt={screenshot.alt}
      width={screenshot.width}
      height={screenshot.height}
      sizes={imageSizes[variant]}
      loading={variant === "cover" ? "eager" : "lazy"}
      fetchPriority={variant === "cover" ? "high" : undefined}
      className="project-image"
    />
  );

  return (
    <figure
      className={cn("project-preview", `project-preview-${variant}`)}
      data-project={projectSlug}
    >
      <div className="project-image-frame">
        {preview ? (
          <Link
            href={preview.href}
            prefetch={false}
            aria-label={preview.label}
            className="project-preview-link"
          >
            {image}
            <span aria-hidden="true" className="project-preview-arrow">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
        ) : (
          image
        )}
      </div>
      {screenshot.caption && (
        <figcaption className="project-preview-caption">
          {screenshot.caption}
        </figcaption>
      )}
    </figure>
  );
}

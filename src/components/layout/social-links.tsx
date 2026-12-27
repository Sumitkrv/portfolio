import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/data/portfolio";

export function SocialLinks({ label }: { label: string }) {
  return (
    <ul
      role="list"
      aria-label={label}
      className="flex flex-wrap items-center gap-x-3.5 gap-y-0 sm:gap-x-5"
    >
      {Object.entries(socialLinks).map(([name, href]) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-muted-foreground transition-colors hover:text-accent-strong sm:text-sm"
          >
            {name}
            <ArrowUpRight
              aria-hidden="true"
              className="size-3 opacity-65 max-[359px]:hidden"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

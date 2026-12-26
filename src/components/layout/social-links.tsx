import { ArrowUpRight, CodeXml, GitBranch, SquareUser } from "lucide-react";
import { socialLinks } from "@/data/portfolio";

const socialIcons = {
  GitHub: GitBranch,
  LinkedIn: SquareUser,
  LeetCode: CodeXml,
} as const;

export function SocialLinks({ label = "Social profiles" }: { label?: string }) {
  return (
    <ul
      role="list"
      aria-label={label}
      className="flex flex-wrap items-center gap-x-4 gap-y-0 max-[359px]:gap-x-3 sm:gap-x-5"
    >
      {(Object.keys(socialLinks) as (keyof typeof socialLinks)[]).map(
        (name) => {
          const Icon = socialIcons[name];

          return (
            <li key={name}>
              <a
                href={socialLinks[name]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-muted-foreground transition-colors hover:text-accent-strong sm:text-sm"
              >
                <Icon aria-hidden="true" className="size-4" />
                {name}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3 opacity-65 max-[359px]:hidden"
                />
              </a>
            </li>
          );
        },
      )}
    </ul>
  );
}

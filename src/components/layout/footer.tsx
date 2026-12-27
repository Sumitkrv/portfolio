import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { CurrentYear } from "@/components/layout/current-year";
import { SocialLinks } from "@/components/layout/social-links";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="site-shell flex flex-wrap items-center justify-between gap-x-5 gap-y-1 py-3.5 sm:py-4">
        <p className="w-full text-xs font-semibold text-muted-foreground sm:w-auto">
          © <CurrentYear initialYear={new Date().getUTCFullYear()} />{" "}
          {portfolio.name}
        </p>
        <SocialLinks label="Footer social profiles" />
        <Link
          href="#top"
          prefetch={false}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-accent-strong max-[389px]:basis-full"
        >
          Back to top <ArrowUp aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </footer>
  );
}

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { SocialLinks } from "@/components/layout/social-links";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/55">
      <div className="site-shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5">
        <p className="text-xs font-semibold text-muted-foreground">
          © {portfolio.copyright} {portfolio.name}
        </p>
        <nav
          className="flex flex-wrap items-center gap-x-4 text-sm font-bold text-muted-foreground"
          aria-label="Footer navigation"
        >
          <Link href="/#projects" className="py-2 hover:text-accent-strong">
            Projects
          </Link>
          <Link href="/#contact" className="py-2 hover:text-accent-strong">
            Contact
          </Link>
        </nav>
        <SocialLinks label="Footer social profiles" />
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-accent-strong"
        >
          Back to top <ArrowUp aria-hidden="true" className="size-4" />
        </a>
      </div>
    </footer>
  );
}

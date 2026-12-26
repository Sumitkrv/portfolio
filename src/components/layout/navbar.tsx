"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Download, Menu } from "lucide-react";
import { navigation, portfolio, type SectionId } from "@/data/portfolio";
import { ScrollProgress } from "@/components/animations/scroll-progress";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Navbar({ resumeHref }: { resumeHref?: string }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<SectionId>();
  const [menuOpen, setMenuOpen] = useState(false);
  const selectedSection = useRef<SectionId | undefined>(undefined);

  useEffect(() => {
    if (!isHome) return;
    const sections = navigation.map(({ id }) => ({
      id,
      element: document.getElementById(id),
    }));
    let frame = 0;

    function updateActiveSection() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const threshold = Math.min(240, window.innerHeight * 0.36);
        const current = sections.findLast(
          ({ element }) =>
            element && element.getBoundingClientRect().top <= threshold,
        );
        const atBottom =
          window.scrollY > 0 &&
          window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 4;
        setActive(atBottom ? navigation.at(-1)?.id : current?.id);
      });
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      cancelAnimationFrame(frame);
    };
  }, [isHome]);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 64rem)");
    function closeForDesktop(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }
    desktop.addEventListener("change", closeForDesktop);
    return () => desktop.removeEventListener("change", closeForDesktop);
  }, []);

  function sectionLink(id: SectionId, label: string, mobile = false) {
    const current = isHome
      ? active === id
      : pathname.startsWith("/projects/") && id === "projects";
    const className = cn(
      "nav-link relative inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground",
      mobile && "w-full justify-between border-b border-line py-3 text-lg",
      current && "text-foreground",
    );
    const children = (
      <>
        {label}
        {id === "contact" && mobile && (
          <ArrowUpRight aria-hidden="true" className="size-4" />
        )}
      </>
    );

    if (!isHome)
      return (
        <Link
          href={`/#${id}`}
          className={className}
          aria-current={current ? "location" : undefined}
        >
          {children}
        </Link>
      );

    return (
      <a
        href={`#${id}`}
        className={className}
        aria-current={current ? "location" : undefined}
        onClick={
          mobile
            ? () => {
                selectedSection.current = id;
              }
            : undefined
        }
      >
        {children}
      </a>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/88 backdrop-blur-md">
      <nav
        className="site-shell flex h-[var(--nav-height)] items-center justify-between gap-3"
        aria-label="Primary navigation"
      >
        <Link
          href={isHome ? "#top" : "/"}
          prefetch={false}
          className="group flex min-h-11 min-w-0 items-center gap-3 font-extrabold tracking-tight"
          title="Home"
        >
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-accent-wash font-mono text-[.65rem] font-medium tracking-tight text-accent-strong transition-colors group-hover:border-accent-strong"
          >
            {portfolio.mark}
          </span>
          <span
            className={cn(
              "min-w-0 text-sm max-[360px]:text-xs",
              resumeHref && "max-[374px]:sr-only",
            )}
          >
            {portfolio.name}
          </span>
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {navigation.map(({ id, label }) => (
            <div key={id}>{sectionLink(id, label)}</div>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {resumeHref && (
            <Button
              asChild
              variant="outline"
              className="max-sm:size-11 max-sm:px-0"
            >
              <a
                href={resumeHref}
                download={portfolio.resumeDownloadName}
                aria-label="Download Resume (PDF)"
                title="Download Resume (PDF)"
              >
                <Download aria-hidden="true" />{" "}
                <span className="hidden sm:inline">Resume</span>
              </a>
            </Button>
          )}
          <AnimatedThemeToggler />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                className="lg:hidden"
                aria-label="Open navigation"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              onCloseAutoFocus={(event) => {
                const section = selectedSection.current;
                selectedSection.current = undefined;
                if (section) {
                  event.preventDefault();
                  document
                    .getElementById(section)
                    ?.focus({ preventScroll: true });
                }
              }}
            >
              <SheetTitle className="pr-12 text-2xl font-extrabold">
                Navigation
              </SheetTitle>
              <nav className="mt-8 grid" aria-label="Mobile navigation">
                {navigation.map(({ id, label }) => (
                  <SheetClose key={id} asChild>
                    {sectionLink(id, label, true)}
                  </SheetClose>
                ))}
              </nav>
              {resumeHref && (
                <Button asChild variant="outline" className="mt-6">
                  <a href={resumeHref} download={portfolio.resumeDownloadName}>
                    Download Resume <Download aria-hidden="true" />
                  </a>
                </Button>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </nav>
      <ScrollProgress />
    </header>
  );
}

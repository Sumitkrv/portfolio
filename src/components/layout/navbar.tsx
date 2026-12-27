"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Download, Menu } from "lucide-react";
import { navigation, portfolio, type SectionId } from "@/data/portfolio";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MobileNavigation = dynamic(
  () =>
    import("@/components/layout/mobile-navigation").then(
      (module) => module.MobileNavigation,
    ),
  { ssr: false },
);

function focusSection(id: SectionId) {
  const target = document.getElementById(id);
  if (!target) return false;
  target.focus({ preventScroll: true });
  requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  return true;
}

export function Navbar({ resumeHref }: { resumeHref?: string }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<SectionId>();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuRequested, setMenuRequested] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const homeLink = useRef<HTMLAnchorElement>(null);
  const selectedSection = useRef<SectionId | undefined>(undefined);
  const focusOnHome = useRef(false);

  useEffect(() => {
    if (!isHome) return;
    const sections = navigation.map(({ id }) => ({
      id,
      element: document.getElementById(id),
    }));
    let positions: { id: SectionId; top: number }[] = [];
    let threshold = 0;
    let end = 0;
    let frame = 0;
    let lastSection: SectionId | undefined | null = null;

    function updateActiveSection() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const scroll = window.scrollY;
        const current = positions.findLast(
          ({ top }) => top <= scroll + threshold,
        );
        const atBottom = scroll > 0 && scroll >= end - 4;
        const nextSection = atBottom ? navigation.at(-1)?.id : current?.id;
        if (lastSection !== nextSection) {
          lastSection = nextSection;
          setActive(nextSection);
        }
      });
    }

    function measureSections() {
      const scroll = window.scrollY;
      positions = sections.flatMap(({ id, element }) =>
        element
          ? [{ id, top: element.getBoundingClientRect().top + scroll }]
          : [],
      );
      threshold = Math.max(
        (homeLink.current?.closest("header")?.offsetHeight ?? 60) + 20,
        Math.min(220, window.innerHeight * 0.35),
      );
      end = document.documentElement.scrollHeight - window.innerHeight;
      updateActiveSection();
    }

    const resize =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(measureSections)
        : undefined;
    resize?.observe(document.body);
    for (const { element } of sections) {
      if (element) resize?.observe(element);
    }
    measureSections();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", measureSections);
    window.addEventListener("hashchange", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", measureSections);
      window.removeEventListener("hashchange", updateActiveSection);
      resize?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isHome || !focusOnHome.current) return;
    focusOnHome.current = false;
    const section = selectedSection.current;
    selectedSection.current = undefined;
    if (section) focusSection(section);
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
      "nav-link relative inline-flex min-h-11 items-center gap-1.5 font-bold text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none",
      mobile
        ? "nav-link-mobile w-full justify-between rounded-control px-3 py-2.5 text-base"
        : "nav-link-desktop rounded-control px-2.5 text-sm",
    );
    const children = (
      <>
        {label}
        {current && mobile && (
          <ArrowRight aria-hidden="true" className="size-4" />
        )}
      </>
    );

    return (
      <Link
        key={id}
        href={isHome ? `#${id}` : `/#${id}`}
        prefetch={false}
        className={className}
        aria-current={current ? "location" : undefined}
        onNavigate={
          mobile
            ? () => {
                selectedSection.current = id;
              }
            : undefined
        }
      >
        {children}
      </Link>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background">
      <Link
        href="#main-content"
        prefetch={false}
        onNavigate={() =>
          document
            .getElementById("main-content")
            ?.focus({ preventScroll: true })
        }
        className="sr-only z-[60] rounded-md bg-foreground px-4 py-2 font-bold text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </Link>
      <nav
        className="site-shell flex h-[var(--nav-height)] items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr]"
        aria-label="Primary navigation"
      >
        <Link
          ref={homeLink}
          href={isHome ? "#top" : "/"}
          prefetch={false}
          className="flex min-h-11 min-w-0 items-center gap-2.5 font-extrabold tracking-tight hover:text-accent-strong lg:justify-self-start"
        >
          <span className="monogram">{portfolio.mark}</span>
          <span
            className={cn(
              "min-w-0 text-sm max-[400px]:text-xs",
              resumeHref && "max-[359px]:sr-only",
            )}
          >
            {portfolio.name}
          </span>
          <span className="sr-only">Home</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map(({ id, label }) => (
            <div key={id}>{sectionLink(id, label)}</div>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1 lg:justify-self-end">
          {resumeHref && (
            <Button
              asChild
              variant="ghost"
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
          <ThemeToggle />
          <Button
            ref={menuButton}
            size="icon"
            variant="ghost"
            className="lg:hidden"
            aria-label="Open navigation"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onFocus={() => setMenuRequested(true)}
            onPointerEnter={() => setMenuRequested(true)}
            onClick={() => {
              selectedSection.current = undefined;
              focusOnHome.current = false;
              setMenuRequested(true);
              setMenuOpen(true);
            }}
          >
            <Menu aria-hidden="true" />
          </Button>
          {menuRequested && (
            <MobileNavigation
              open={menuOpen}
              onOpenChange={setMenuOpen}
              resumeHref={resumeHref}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                const section = selectedSection.current;
                if (section) {
                  if (focusSection(section)) {
                    selectedSection.current = undefined;
                    return;
                  }
                  focusOnHome.current = true;
                }
                const trigger = menuButton.current;
                const returnTarget = trigger?.getClientRects().length
                  ? trigger
                  : homeLink.current;
                returnTarget?.focus({ preventScroll: true });
              }}
            >
              {navigation.map(({ id, label }) => sectionLink(id, label, true))}
            </MobileNavigation>
          )}
        </div>
      </nav>
    </header>
  );
}

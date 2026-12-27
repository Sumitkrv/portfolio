"use client";

import { Download } from "lucide-react";
import { Children, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { portfolio } from "@/data/portfolio";

export function MobileNavigation({
  children,
  open,
  onOpenChange,
  onCloseAutoFocus,
  resumeHref,
}: {
  children: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCloseAutoFocus: (event: Event) => void;
  resumeHref?: string;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        id="mobile-navigation-panel"
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <SheetTitle className="border-b border-line pr-12 pb-5 text-xl font-extrabold">
          Navigation
        </SheetTitle>
        <nav className="mt-4 grid gap-0.5" aria-label="Mobile navigation">
          {Children.map(children, (link) => (
            <SheetClose asChild>{link}</SheetClose>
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
  );
}

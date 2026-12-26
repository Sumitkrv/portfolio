"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ComponentProps } from "react";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;
export const SheetTitle = Dialog.Title;

export function SheetContent({
  children,
  ...props
}: ComponentProps<typeof Dialog.Content>) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="sheet-overlay fixed inset-0 z-50 bg-black/50" />
      <Dialog.Content
        aria-describedby={undefined}
        className="sheet-panel fixed inset-y-0 right-0 z-50 w-[min(100%,25rem)] overflow-y-auto border-l border-line bg-background p-6 shadow-2xl sm:p-8"
        {...props}
      >
        {children}
        <Dialog.Close asChild>
          <Button
            variant="outline"
            size="icon"
            className="absolute top-5 right-5"
            aria-label="Close navigation"
          >
            <X aria-hidden="true" />
          </Button>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

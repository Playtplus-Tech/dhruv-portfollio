"use client";

import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const Sheet = Dialog.Root;
const SheetTrigger = Dialog.Trigger;
const SheetClose = Dialog.Close;
const SheetPortal = Dialog.Portal;

function SheetOverlay({ className, ...props }) {
  return (
    <Dialog.Overlay
      className={cn(
        "fixed inset-0 z-50 bg-surface/80 backdrop-blur-xs duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        className,
      )}
      {...props}
    />
  );
}

function SheetContent({ className, children, ...props }) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <Dialog.Content
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[min(90vw,22rem)] flex-col gap-5 overflow-y-auto overscroll-contain border-l border-outline-variant bg-surface px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl ease-surface-enter data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right duration-225",
          className,
        )}
        {...props}
      >
        {children}
        <Dialog.Close
          aria-label="Close navigation menu"
          className="absolute right-4 top-[max(0.875rem,env(safe-area-inset-top))] inline-flex size-11 items-center justify-center rounded-full border border-outline-variant text-secondary hover:text-on-surface transition-colors duration-state-change"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </Dialog.Close>
      </Dialog.Content>
    </SheetPortal>
  );
}

function SheetTitle({ className, ...props }) {
  return (
    <Dialog.Title
      className={cn(
        "font-headline text-headline-sm text-on-surface",
        className,
      )}
      {...props}
    />
  );
}

function SheetDescription({ className, ...props }) {
  return (
    <Dialog.Description
      className={cn("font-body text-body-sm text-secondary", className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetDescription,
};

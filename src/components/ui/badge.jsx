import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border font-body transition-colors duration-state-change ease-state-change",
  {
    variants: {
      variant: {
        default:
          "bg-surface-container border-outline-variant px-3 py-1 text-body-sm text-on-surface-variant",
        status:
          "bg-surface-container-low border-outline-variant px-4 py-1.5 font-label text-label-xs text-outline uppercase",
        floating:
          "bg-surface/85 border-outline-variant px-3.5 py-1.5 font-label text-label-xs text-on-surface uppercase tracking-wider",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export function Badge({ className, variant, ...props }) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { badgeVariants };

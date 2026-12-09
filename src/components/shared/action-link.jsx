import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANT_CLASSES = {
  inline:
    "inline-flex items-center gap-1.5 font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm",
  footer:
    "inline-flex items-center gap-1 font-body text-body-sm text-secondary hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm",
  pill: "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2 font-body text-label-md hover:bg-on-surface transition-colors duration-state-change ease-state-change",
  outline:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-outline/40 px-5 py-2 font-body text-label-md text-on-surface hover:border-primary transition-colors duration-state-change ease-state-change",
};

export default function ActionLink({
  href,
  label,
  icon = "none",
  variant = "inline",
  isExternal = false,
  className,
  onClick,
}) {
  const IconComponent =
    icon === "external" ? ArrowUpRight : icon === "arrow" ? ArrowRight : null;

  const content = (
    <>
      <span className="min-w-0 wrap-anywhere">{label}</span>
      {IconComponent && (
        <IconComponent
          className="w-3.5 h-3.5 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
      )}
    </>
  );

  const classes = cn(VARIANT_CLASSES[variant], className);

  if (!isExternal && href.startsWith("/")) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  const externalProps = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a href={href} className={classes} onClick={onClick} {...externalProps}>
      {content}
    </a>
  );
}

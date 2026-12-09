import { cn } from "@/lib/utils";

export default function SectionContainer({
  children,
  className,
  width = "site",
}) {
  return (
    <div
      className={cn(
        "site-rail",
        width === "reading" && "reading-rail",
        className,
      )}
    >
      {children}
    </div>
  );
}

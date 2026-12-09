import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function SkillPill({ label, className }) {
  return (
    <Badge variant="default" className={cn(className)}>
      {label}
    </Badge>
  );
}

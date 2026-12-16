import { Badge } from "@/components/ui/badge"
import { disciplines, type Discipline } from "@/data/team"
import { cn } from "@/lib/utils"

/** Background swatch class per discipline (maps to theme chart tokens) */
export const disciplineSwatch: Record<Discipline, string> = {
  product: "bg-chart-1",
  visual: "bg-chart-2",
  graphic: "bg-chart-3",
  motion: "bg-chart-4",
  creative: "bg-chart-5",
  "design-ops": "bg-brand-grey",
}

export function DisciplineBadge({
  discipline,
  className,
}: {
  discipline: Discipline
  className?: string
}) {
  return (
    <Badge
      variant="outline"
      className={cn("gap-1.5 font-normal text-muted-foreground", className)}
    >
      <span className={cn("size-1.5 rounded-full", disciplineSwatch[discipline])} />
      {disciplines[discipline].short}
    </Badge>
  )
}

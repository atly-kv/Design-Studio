import { cn } from "@/lib/utils"

/** The portal's base surface: a soft, bordered panel used across bento grids. */
export function Tile({
  className,
  style,
  index,
  children,
  ...props
}: React.ComponentProps<"section"> & { index?: number }) {
  return (
    <section
      className={cn(
        "reveal relative flex flex-col overflow-hidden rounded-2xl border bg-card p-5 text-card-foreground sm:p-6",
        className
      )}
      style={{ ...(index !== undefined ? { "--i": index } : {}), ...style } as React.CSSProperties}
      {...props}
    >
      {children}
    </section>
  )
}

export function TileHeader({
  icon,
  title,
  action,
  className,
}: {
  icon?: React.ReactNode
  title: React.ReactNode
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("mb-4 flex items-center justify-between gap-3", className)}>
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground [&_svg]:size-4">
        {icon}
        <span>{title}</span>
      </div>
      {action}
    </div>
  )
}

"use client"

import { CalendarClockIcon } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { useNow } from "@/hooks/use-now"
import { meetings } from "@/data/studio"
import { dayLabel, relativeTime, timeLabel, upcomingMeetings } from "@/lib/schedule"
import { cn } from "@/lib/utils"

export function LiveDot({ live }: { live: boolean }) {
  return (
    <span className="relative flex size-2.5">
      {live ? (
        <span className="animate-ping-slow absolute inline-flex size-full rounded-full bg-brand-red" />
      ) : null}
      <span
        className={cn(
          "relative inline-flex size-2.5 rounded-full",
          live ? "bg-brand-red" : "bg-brand"
        )}
      />
    </span>
  )
}

export function UpNext({ className, compact = false }: { className?: string; compact?: boolean }) {
  const now = useNow()
  const list = now ? upcomingMeetings(meetings, new Date(now)) : null

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border bg-background/70",
        compact ? "p-4" : "p-5",
        className
      )}
    >
      <div className={cn("flex items-center gap-2 text-sm font-medium text-muted-foreground", compact ? "mb-2" : "mb-4")}>
        <CalendarClockIcon className="size-4" />
        Up next at the studio
      </div>
      <ol className="flex flex-col divide-y">
        {list
          ? list.map(({ meeting, start, live }) => {
              const nowDate = new Date(now!)
              return (
                <li
                  key={meeting.id}
                  className={cn(
                    "flex items-center gap-3 first:pt-0 last:pb-0",
                    compact ? "py-1.5" : "py-2"
                  )}
                >
                  <LiveDot live={live} />
                  <p className="min-w-0 flex-1 truncate text-sm font-medium">
                    {meeting.title}
                    <span className="font-normal text-muted-foreground">
                      {" "}&middot; {dayLabel(start, nowDate)} {timeLabel(start)}
                    </span>
                  </p>
                  <p
                    className={cn(
                      "shrink-0 font-mono text-xs tabular-nums",
                      live ? "font-semibold text-brand-red" : "text-muted-foreground"
                    )}
                  >
                    {live ? "Live now" : relativeTime(start, nowDate)}
                  </p>
                </li>
              )
            })
          : [0, 1].map((i) => (
              <li key={i} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                <Skeleton className="mt-1.5 size-2.5 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-1/3" />
                  <Skeleton className="h-3 w-4/5" />
                </div>
              </li>
            ))}
      </ol>
      {compact ? null : (
        <p className="mt-auto pt-4 text-xs text-muted-foreground">
          No invite yet? Your buddy will loop you in right away.
        </p>
      )}
    </div>
  )
}

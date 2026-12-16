import type { Metadata } from "next"
import {
  BusIcon,
  CalendarDaysIcon,
  MountainSnowIcon,
  QuoteIcon,
  TrophyIcon,
  UtensilsIcon,
  type LucideIcon,
} from "lucide-react"
import { PageHeader, PageShell, SectionHeading } from "@/components/page-header"
import { Tile } from "@/components/tile"
import { MemberAvatar, personShortName } from "@/components/member-avatar"
import { UpNext } from "@/components/home/up-next"
import { culture, meetings } from "@/data/studio"
import { team } from "@/data/team"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Culture" }

const icons: Record<string, LucideIcon> = {
  workations: MountainSnowIcon,
  trips: BusIcon,
  sports: TrophyIcon,
  lunch: UtensilsIcon,
}

export default function CulturePage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Chill out at KV Design Studio"
        title="We work hard on pixels. We chill hard too."
        description="Here’s how the studio recharges its creativity — and the rituals that keep us in sync."
      />

      <div className="grid gap-4 md:grid-cols-6 lg:gap-5">
        {culture.map((c, i) => {
          const Icon = icons[c.id] ?? MountainSnowIcon
          const wide = i === 0 || i === 3
          return (
            <Tile
              key={c.id}
              index={i}
              className={cn(
                "gap-4",
                wide ? "md:col-span-4" : "md:col-span-2",
                i === 0 && "bg-foreground text-background dark:bg-card dark:text-card-foreground"
              )}
            >
              <span
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl",
                  i === 0 ? "bg-background/10" : "bg-accent text-accent-foreground"
                )}
              >
                <Icon className="size-5" />
              </span>
              <h2 className="text-xl font-semibold tracking-tight">{c.title}</h2>
              <p className={cn("leading-relaxed text-pretty", i === 0 ? "opacity-75" : "text-muted-foreground")}>
                {c.body}
              </p>
              {c.id === "workations" ? (
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                  <div className="flex -space-x-2.5">
                    {team
                      .filter((m) => m.photo)
                      .slice(0, 12)
                      .map((m) => (
                        <MemberAvatar key={m.id} person={m.id} className="size-9 ring-2 ring-foreground dark:ring-card" />
                      ))}
                  </div>
                  <span className="text-sm opacity-70">The whole crew, every time.</span>
                </div>
              ) : null}
              {c.quote ? (
                <figure className="mt-auto rounded-2xl border bg-background/60 p-4">
                  <QuoteIcon className="size-4 text-brand-red" />
                  <blockquote className="mt-2 text-lg font-medium tracking-tight text-foreground italic">
                    “{c.quote}”
                  </blockquote>
                  {c.quoteBy ? (
                    <figcaption className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                      <MemberAvatar person={c.quoteBy} size="sm" />
                      {personShortName(c.quoteBy)}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
            </Tile>
          )
        })}
      </div>

      <section className="mt-14">
        <SectionHeading
          title="Studio rituals"
          description="Meetings at KV aren’t boring. They’re just… creatively scheduled."
        />
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_1.1fr] lg:gap-5">
          {meetings.map((m, i) => (
            <Tile key={m.id} index={i} className="gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <CalendarDaysIcon className="size-4" />
                <span className="font-mono">{m.label}</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{m.title}</h3>
              <ul className="flex flex-col gap-2">
                {m.agenda.map((a) => (
                  <li key={a} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                    {a}
                  </li>
                ))}
              </ul>
            </Tile>
          ))}
          <UpNext className="reveal bg-card" />
        </div>
      </section>
    </PageShell>
  )
}

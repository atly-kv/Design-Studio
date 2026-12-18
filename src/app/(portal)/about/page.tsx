import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRightIcon,
  BoxesIcon,
  FilmIcon,
  LayoutTemplateIcon,
  MegaphoneIcon,
  PaletteIcon,
  SearchCheckIcon,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageShell, SectionHeading } from "@/components/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TeamBody } from "@/components/about/team-body"
import { CultureBody } from "@/components/about/culture-body"
import { HowWeWork } from "@/components/work/how-we-work"
import { Tile } from "@/components/tile"
import { MemberAvatar } from "@/components/member-avatar"
import { disciplineSwatch } from "@/components/discipline-badge"
import { approachSteps, milestones, services, studio } from "@/data/studio"
import { sessions } from "@/data/sessions"
import { disciplines, team, type Discipline } from "@/data/team"

export const metadata: Metadata = { title: "About the Studio" }

const serviceIcons: Record<string, LucideIcon> = {
  product: LayoutTemplateIcon,
  systems: BoxesIcon,
  visual: PaletteIcon,
  brand: MegaphoneIcon,
  motion: FilmIcon,
  research: SearchCheckIcon,
}

export default function AboutPage() {
  const byDiscipline = (Object.keys(disciplines) as Discipline[])
    .map((d) => ({ id: d, ...disciplines[d], members: team.filter((m) => m.discipline === d) }))
    .filter((d) => d.members.length > 0)

  const stats = [
    { value: String(team.length), label: "designers" },
    { value: String(byDiscipline.length), label: "disciplines" },
    { value: String(sessions.length), label: "up-skilling sessions" },
    { value: "1", label: "very busy chai machine" },
  ]

  return (
    <PageShell>
      <Tabs defaultValue="studio" className="gap-8">
        <TabsList>
          <TabsTrigger value="studio">The studio</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="culture">Culture</TabsTrigger>
          <TabsTrigger value="how">How we work</TabsTrigger>
        </TabsList>
        <TabsContent value="studio">
      {/* Hero */}
      <section className="reveal grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            <span className="kv-hairline h-[3px] w-6 rounded-full" />
            About the studio
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            {team.length} designers, one studio.{" "}
            <span className="text-primary">Products people actually enjoy using.</span>
          </h1>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 lg:col-span-5">
          {team.map((m, i) => (
            <Link
              key={m.id}
              href={`/team?member=${m.id}`}
              title={`${m.name}, ${m.role}`}
              aria-label={`${m.name}, ${m.role}. Open profile`}
              className="kv-pop relative hover:z-30 focus-visible:z-30"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span
                className="kv-float group relative block size-[72px] rounded-full ring-1 ring-border/40 transition-all hover:scale-125 hover:ring-brand/50"
                style={{ animation: `kv-float ${3.2 + (i % 4) * 0.6}s ease-in-out ${(i * 0.3).toFixed(1)}s infinite` }}
              >
                <MemberAvatar person={m.id} className="size-full" />
                <span className="pointer-events-none absolute -bottom-7 left-1/2 z-20 -translate-x-1/2 rounded-full bg-popover px-2 py-0.5 text-xs font-medium whitespace-nowrap text-popover-foreground opacity-0 ring-1 ring-border transition-opacity group-hover:opacity-100">
                  {m.nickname}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card p-5">
            <dt className="font-mono text-4xl font-semibold tabular-nums">{s.value}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
          </div>
        ))}
      </dl>

      {/* Mission + about */}
      <div className="mt-5 grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Tile index={1} className="justify-between gap-8 border-brand/40 bg-accent/60 lg:col-span-7">
          <p className="text-sm font-medium text-muted-foreground">Our mission</p>
          <p className="text-2xl leading-snug font-semibold tracking-tight text-balance md:text-3xl">
            {studio.mission}
          </p>
        </Tile>
        <Tile index={2} className="gap-3 lg:col-span-5">
          <p className="text-sm font-medium text-muted-foreground">Who we are</p>
          <p className="leading-relaxed text-pretty">{studio.about}</p>
          <p className="mt-auto text-sm text-muted-foreground italic">“{studio.tagline}”</p>
        </Tile>
      </div>

      {/* What we do */}
      <section className="mt-16">
        <SectionHeading title="What we do" description="Six things we’re good at, often in the same week." />
        <div className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.id] ?? BoxesIcon
            return (
              <div
                key={s.id}
                className="reveal group flex flex-col gap-3 bg-card p-6 transition-colors hover:bg-accent/40"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-brand group-hover:text-[#06202d]">
                  <Icon className="size-5" />
                </span>
                <p className="text-lg font-semibold tracking-tight">{s.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Approach */}
      <section className="mt-16">
        <SectionHeading
          title="How we approach a problem"
          description="The same six moves, whether it’s a banking app or a festival poster."
        />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {approachSteps.map((s, i) => (
            <li
              key={s.title}
              className="reveal relative flex flex-col gap-2 rounded-2xl border bg-card p-4"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-brand font-mono text-xs font-semibold text-[#06202d]">
                {i + 1}
              </span>
              <p className="mt-2 font-semibold">{s.title}</p>
              <p className="text-sm text-muted-foreground">{s.body}</p>
              {i < approachSteps.length - 1 ? (
                <ArrowRightIcon className="absolute top-6 -right-3 z-10 hidden size-4 rounded-full bg-background text-muted-foreground lg:block" />
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      {/* Priorities */}
      <section className="mt-16 grid gap-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-balance">What every designer signs up for.</h2>
          <p className="mt-3 text-muted-foreground">Our priorities, in plain words.</p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {studio.priorities.map((p, i) => (
            <li
              key={p}
              className="reveal flex gap-4 rounded-2xl border bg-card p-5"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="font-mono text-sm font-semibold text-[#03aeee] tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed">{p}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Story */}
      <section className="mt-16">
        <SectionHeading title="Our story so far" />
        <ol className="relative grid gap-6 border-t pt-8 md:grid-cols-5 md:gap-4">
          {milestones.map((m, i) => (
            <li key={m.year} className="reveal relative" style={{ "--i": i } as React.CSSProperties}>
              <span className="absolute -top-[2.3rem] left-0 size-3 rounded-full border-2 border-background bg-[#03aeee] ring-1 ring-[#03aeee]" />
              <p className="font-mono text-sm text-muted-foreground">{m.year}</p>
              <p className="mt-1 font-semibold">{m.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{m.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Team */}
      <section className="mt-16">
        <SectionHeading
          title="Meet our team"
          description={studio.teamBlurb}
          action={
            <Button asChild variant="outline">
              <Link href="/team">
                Team directory
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </Button>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {byDiscipline.map((d, i) => (
            <Tile key={d.id} index={i} className="gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`size-2.5 rounded-full ${disciplineSwatch[d.id]}`} />
                    <h3 className="font-semibold">{d.label}</h3>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>
                </div>
                <span className="font-mono text-2xl font-semibold tabular-nums">{d.members.length}</span>
              </div>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {d.members.map((m) => (
                  <Link
                    key={m.id}
                    href={`/team?member=${m.id}`}
                    title={m.name}
                    className="rounded-full ring-2 ring-transparent transition hover:ring-[#03aeee]"
                  >
                    <MemberAvatar person={m.id} className="size-10" />
                  </Link>
                ))}
              </div>
            </Tile>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="reveal mt-16 grid gap-6 rounded-3xl border bg-surface p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10">
        <p className="max-w-[65ch] text-lg leading-relaxed text-pretty">{studio.closing}</p>
        <div className="flex flex-wrap gap-2">
          <Button asChild className="rounded-full">
            <Link href="/process">
              Our process
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/culture">Our culture</Link>
          </Button>
        </div>
      </section>
        </TabsContent>
        <TabsContent value="team">
          <TeamBody />
        </TabsContent>
        <TabsContent value="culture">
          <CultureBody />
        </TabsContent>
        <TabsContent value="how">
          <HowWeWork />
        </TabsContent>
      </Tabs>
    </PageShell>
  )
}

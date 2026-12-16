import Link from "next/link"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  FileTextIcon,
  MessageCircleQuestionIcon,
  PlayCircleIcon,
  PresentationIcon,
  UsersIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { PageShell } from "@/components/page-header"
import { Tile, TileHeader } from "@/components/tile"
import { MemberAvatar, personShortName } from "@/components/member-avatar"
import { disciplineSwatch } from "@/components/discipline-badge"
import { HomeHero } from "@/components/home/home-hero"
import { OnboardingTile } from "@/components/home/onboarding-tile"
import { SkillsTile } from "@/components/home/skills-tile"
import { CalendarInsight } from "@/components/home/calendar-insight"
import { disciplines, goToPeople, team, type Discipline } from "@/data/team"
import { formatSessionDate, sessions, sessionsByDateDesc } from "@/data/sessions"
import { productDesignDocs } from "@/data/resources"

function LatestSessionTile({ index }: { index: number }) {
  const latest = sessionsByDateDesc[0]!
  const recent = sessionsByDateDesc.slice(1, 4)
  const d = formatSessionDate(latest.date)
  return (
    <Tile index={index} className="lg:col-span-7">
      <TileHeader
        icon={<PresentationIcon />}
        title="Up-skilling sessions"
        action={
          <Button asChild variant="ghost" size="sm">
            <Link href="/sessions">
              All {sessions.length} sessions
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        }
      />
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="flex w-14 shrink-0 flex-col items-center rounded-xl border bg-muted/40 py-2">
              <span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                {d.month}
              </span>
              <span className="font-mono text-2xl font-semibold tabular-nums">{d.day}</span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Latest session
              </p>
              <p className="mt-1 text-lg leading-snug font-semibold tracking-tight">
                {latest.title}
              </p>
              <div className="mt-2 flex items-center gap-2">
                {latest.speakers.map((s) => (
                  <span key={s} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MemberAvatar person={s} size="sm" />
                    {personShortName(s)}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {latest.recording ? (
              <Button asChild variant="secondary">
                <a href={latest.recording} target="_blank" rel="noreferrer">
                  <PlayCircleIcon data-icon="inline-start" />
                  Watch recording
                </a>
              </Button>
            ) : null}
          </div>
        </div>
        <ul className="flex flex-col divide-y border-t md:border-t-0 md:border-l md:pl-6">
          {recent.map((s) => {
            const sd = formatSessionDate(s.date)
            return (
              <li key={s.id}>
                <Link
                  href={`/sessions#${s.id}`}
                  className="group flex items-center gap-3 py-2.5 text-sm"
                >
                  <span className="w-12 shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                    {sd.day} {sd.month}
                  </span>
                  <span className="flex-1 truncate group-hover:text-primary">{s.title}</span>
                  <ArrowRightIcon className="size-3.5 -translate-x-1 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </Tile>
  )
}

function TeamSnapshotTile({ index }: { index: number }) {
  const counts = team.reduce(
    (acc, m) => ({ ...acc, [m.discipline]: (acc[m.discipline] ?? 0) + 1 }),
    {} as Partial<Record<Discipline, number>>
  )
  const entries = (Object.keys(disciplines) as Discipline[])
    .map((d) => [d, counts[d] ?? 0] as const)
    .filter(([, n]) => n > 0)
  const withPhotos = team.filter((m) => m.photo)

  return (
    <Tile index={index} className="lg:col-span-5">
      <TileHeader
        icon={<UsersIcon />}
        title="The crew"
        action={
          <Button asChild variant="ghost" size="sm">
            <Link href="/team">
              Meet everyone
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        }
      />
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-4xl font-semibold tracking-tight tabular-nums">
          {team.length}
        </span>
        <span className="text-sm text-muted-foreground">
          designers across {entries.length} disciplines
        </span>
      </div>
      <AvatarGroup className="mt-4">
        {withPhotos.slice(0, 8).map((m) => (
          <MemberAvatar key={m.id} person={m.id} className="size-9" />
        ))}
        <AvatarGroupCount className="size-9 text-xs">
          +{team.length - 8}
        </AvatarGroupCount>
      </AvatarGroup>
      <div className="mt-6 flex h-2 overflow-hidden rounded-full" aria-hidden>
        {entries.map(([d, n]) => (
          <span
            key={d}
            className={`${disciplineSwatch[d]} h-full`}
            style={{ width: `${(n / team.length) * 100}%` }}
          />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
        {entries.map(([d, n]) => (
          <li key={d} className="flex items-center gap-2">
            <span className={`size-2 rounded-full ${disciplineSwatch[d]}`} />
            <span className="flex-1 truncate text-muted-foreground">
              {disciplines[d].label}
            </span>
            <span className="font-mono text-xs tabular-nums">{n}</span>
          </li>
        ))}
      </ul>
    </Tile>
  )
}

function WhoToAskTile({ index }: { index: number }) {
  const picks = goToPeople.filter((g) => g.kind === "work").slice(0, 6)
  return (
    <Tile index={index} className="lg:col-span-7">
      <TileHeader
        icon={<MessageCircleQuestionIcon />}
        title="The right person to approach"
        action={
          <Button asChild variant="ghost" size="sm">
            <Link href="/team#ask">
              Full map
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        }
      />
      <ul className="grid gap-x-6 sm:grid-cols-2">
        {picks.map((g) => (
          <li key={g.topic} className="flex items-center gap-3 border-b py-3 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
            <div className="flex -space-x-2">
              {g.people.map((p) => (
                <MemberAvatar key={p} person={p} className="ring-2 ring-card" />
              ))}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{g.topic}</p>
              <p className="truncate text-xs text-muted-foreground">
                {g.people.map(personShortName).join(" & ")}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Tile>
  )
}

function DocsTile({ index }: { index: number }) {
  return (
    <Tile index={index} className="lg:col-span-5">
      <TileHeader icon={<FileTextIcon />} title="Kickoff to handoff" />
      <ul className="-mx-2 flex flex-col">
        {productDesignDocs.map((d) => {
          const external = !d.internal
          const inner = (
            <>
              <span className="flex-1 truncate">{d.title}</span>
              {d.status === "draft" ? (
                <Badge variant="outline" className="font-normal text-muted-foreground">
                  Draft
                </Badge>
              ) : null}
              {external ? (
                <ArrowUpRightIcon className="size-4 text-muted-foreground" />
              ) : (
                <ArrowRightIcon className="size-4 text-muted-foreground" />
              )}
            </>
          )
          const cls =
            "flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-muted"
          return (
            <li key={d.title}>
              {external ? (
                <a href={d.href} target="_blank" rel="noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <Link href={d.internal!} className={cls}>
                  {inner}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </Tile>
  )
}

export default function HomePage() {
  return (
    <PageShell className="space-y-4 lg:space-y-5">
      <HomeHero />
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <CalendarInsight index={1} className="lg:col-span-12" />
        <LatestSessionTile index={2} />
        <OnboardingTile index={4} className="lg:col-span-5" />
        <SkillsTile index={5} className="lg:col-span-7" />
        <TeamSnapshotTile index={6} />
        <WhoToAskTile index={7} />
        <DocsTile index={8} />
      </div>
    </PageShell>
  )
}

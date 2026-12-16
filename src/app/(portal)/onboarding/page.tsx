import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRightIcon,
  BellRingIcon,
  CalendarDaysIcon,
  HashIcon,
  LaptopIcon,
  MailIcon,
  MessageSquareIcon,
  MicIcon,
  TriangleAlertIcon,
  UserRoundCheckIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageShell, SectionHeading } from "@/components/page-header"
import { Tile } from "@/components/tile"
import { KvMark } from "@/components/kv-logo"
import { MemberAvatar } from "@/components/member-avatar"
import { HelloCycle } from "@/components/onboarding/hello-cycle"
import { OnboardingChecklist } from "@/components/onboarding/onboarding-checklist"
import { meetings, slackChannels } from "@/data/studio"

export const metadata: Metadata = { title: "Onboarding" }

const firstDay = [
  {
    icon: UserRoundCheckIcon,
    title: "Meet your buddy",
    body: "Your buddy is assigned by HR and will help you get started.",
  },
  {
    icon: LaptopIcon,
    title: "Gear & goodies",
    body: "Your designer starter pack: laptop, accessories and the welcome kit.",
  },
  {
    icon: MessageSquareIcon,
    title: "Tool setup",
    body: "Email for the serious stuff, Slack for everything else — internal chats, clients and company updates.",
  },
]

export default function OnboardingPage() {
  return (
    <PageShell>
      {/* Welcome hero */}
      <section className="reveal relative mb-10 overflow-hidden rounded-3xl border bg-card p-6 sm:p-10">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
        <KvMark className="pointer-events-none absolute top-1/2 -right-12 size-80 -translate-y-1/2 opacity-[0.08]" />
        <div className="relative max-w-2xl">
          <p className="mb-4 flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            <span className="kv-hairline h-[3px] w-6 rounded-full" />
            Welcome aboard
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.05]">
            <HelloCycle />
            <span className="block">Welcome to KV Design Studio.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-pretty text-muted-foreground">
            We’re super excited to have you join our creative crew. You’re now part of a team that{" "}
            <strong className="font-medium text-foreground">designs like Picasso</strong>,{" "}
            <strong className="font-medium text-foreground">collaborates like the Avengers</strong>, and{" "}
            <strong className="font-medium text-foreground">drinks tea like true connoisseurs</strong>{" "}
            (don’t ask us what that word means — we’re still not 100% sure).
          </p>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-muted-foreground">
            Your first few days are all about getting set up, meeting the people, and experiencing
            our design culture.
          </p>
        </div>
      </section>

      {/* First day at a glance */}
      <section className="mb-12">
        <SectionHeading title="Your first day at a glance" description="Your buddy will help you get started." />
        <ol className="grid gap-4 md:grid-cols-3">
          {firstDay.map((s, i) => (
            <Tile key={s.title} index={i} className="gap-3">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <s.icon className="size-5" />
                </span>
                <span className="font-mono text-sm text-muted-foreground tabular-nums">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-2 font-semibold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </Tile>
          ))}
        </ol>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
        <OnboardingChecklist />

        <aside className="flex flex-col gap-4 lg:sticky lg:top-20">
          <Tile index={1} className="gap-3 border-amber-500/30 bg-amber-50/60 dark:bg-amber-950/20">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-300">
              <TriangleAlertIcon className="size-4" />
              Pro tip
            </div>
            <p className="text-sm leading-relaxed">
              If your buddy is{" "}
              <Link href="/team?member=george-paul" className="font-medium underline-offset-4 hover:underline">
                George Paul
              </Link>{" "}
              or{" "}
              <Link href="/team?member=jaikrishna-tj" className="font-medium underline-offset-4 hover:underline">
                Jaikrishna T J
              </Link>
              … let’s just say your onboarding might feel like a{" "}
              <strong className="font-semibold">solo adventure game</strong>.
            </p>
            <p className="text-sm text-muted-foreground italic">
              They’re legendary… but also mysteriously absent. You’ll hear tales.
            </p>
            <div className="flex -space-x-2 pt-1">
              <MemberAvatar person="george-paul" className="ring-2 ring-card" />
              <MemberAvatar person="jaikrishna-tj" className="ring-2 ring-card" />
            </div>
          </Tile>

          <Tile index={2} className="gap-4" id="slack">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <HashIcon className="size-4" />
              Design studio Slack channels
            </div>
            <ul className="flex flex-col gap-3">
              {slackChannels.map((c) => (
                <li key={c.name}>
                  <p className="font-mono text-sm font-medium">#{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.purpose}</p>
                </li>
              ))}
            </ul>
            <div className="flex gap-2 rounded-xl bg-muted/60 p-3 text-sm">
              <BellRingIcon className="mt-0.5 size-4 shrink-0 text-primary" />
              <p>
                <span className="font-medium">Don’t miss Slack updates.</span>{" "}
                <span className="text-muted-foreground">
                  That’s where the important stuff drops — cake in the pantry, surprise snacks,
                  messages from your team or manager.
                </span>
              </p>
            </div>
          </Tile>

          <Tile index={3} className="gap-4">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <CalendarDaysIcon className="size-4" />
              Meetings (creatively scheduled)
            </div>
            {meetings.map((m) => (
              <div key={m.id}>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-medium">{m.title}</p>
                  <p className="font-mono text-xs text-muted-foreground">{m.label}</p>
                </div>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-sm text-muted-foreground marker:text-muted-foreground/50">
                  {m.agenda.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Tile>

          <Tile index={4} className="gap-3">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MailIcon className="size-4" />
              Not sure who to ask?
            </div>
            <p className="text-sm text-muted-foreground">
              Figma crisis, a font debate or a lost master file? The map tells you exactly who to ping.
            </p>
            <Button asChild variant="outline" className="mt-1 w-fit">
              <Link href="/team#ask">
                The full who-to-ask map
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </Button>
          </Tile>
        </aside>
      </div>

      {/* Send-off */}
      <section className="reveal mt-12 grid gap-6 rounded-3xl border bg-foreground p-6 text-background sm:p-10 md:grid-cols-[1fr_auto] md:items-center dark:bg-card dark:text-card-foreground">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium opacity-70">
            <MicIcon className="size-4" />
            Your first stand-up intro
          </p>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-balance md:text-3xl">
            Be ready for tomorrow’s Daily Stand-Up — you’ll get the classic new-member intro spotlight.
          </p>
          <p className="mt-3 opacity-70">
            Welcome again to KV Design Studio. We can’t wait to see what you create.
          </p>
        </div>
        <Button asChild size="lg" variant="secondary" className="h-10 w-fit px-4">
          <Link href="/team">
            Meet the crew
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
        </Button>
      </section>
    </PageShell>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon, FileTextIcon, HashIcon, PaletteIcon, PresentationIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { PageHeader, PageShell, SectionHeading } from "@/components/page-header"
import { Tile } from "@/components/tile"
import { ToolLogo } from "@/components/brand-icons"
import { MemberAvatar, personShortName } from "@/components/member-avatar"
import { productDesignDocs, toolCategories, tools } from "@/data/resources"
import { slackChannels } from "@/data/studio"
import { sessions } from "@/data/sessions"
import { getMember } from "@/data/team"

export const metadata: Metadata = { title: "Resources" }

const sessionTitle = Object.fromEntries(sessions.map((s) => [s.id, s.title]))

const creativeContacts = [
  { area: "Visual design", people: ["nithin-m-warrier", "atly-k-joseph"] },
  { area: "Animation / Motion graphics", people: ["girish-s"] },
]

function hostOf(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "")
  } catch {
    return href
  }
}

export default function ResourcesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="UX & UI · Creative & Graphics"
        title="Asking the right person for the right file."
        description="Because great design doesn’t start with tools. Docs, contacts, tools and channels the studio relies on every day."
      />

      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Tile index={1} className="lg:col-span-7">
          <div className="mb-1 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <FileTextIcon className="size-4" />
            Product design
          </div>
          <p className="mb-4 text-sm text-muted-foreground">
            How we go from kickoff to developer handoff without losing our minds (or files).
          </p>
          <ul className="-mx-2 flex flex-col">
            {productDesignDocs.map((d) => (
              <li key={d.href}>
                <Link
                  href={d.internal ?? d.href}
                  className="group flex items-start gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-muted"
                >
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border bg-background">
                    <FileTextIcon className="size-4 text-muted-foreground" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-medium">
                      {d.title}
                      {d.status === "draft" ? (
                        <Badge variant="outline" className="font-normal text-muted-foreground">Draft</Badge>
                      ) : null}
                    </span>
                    <span className="block text-sm text-muted-foreground">{d.description}</span>
                  </span>
                  <ArrowRightIcon className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Tile>

        <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
          <Tile index={2}>
            <div className="mb-1 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <PaletteIcon className="size-4" />
              Creative · Graphics · Animation
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              Creative work moves fast and comes in hot. There’s a method to the madness — here’s who to reach out to.
            </p>
            <ul className="flex flex-col gap-4">
              {creativeContacts.map((c) => (
                <li key={c.area}>
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{c.area}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {c.people.map((p) => (
                      <Link
                        key={p}
                        href={`/team?member=${p}`}
                        className="flex items-center gap-2 rounded-full border bg-background py-1 pr-3 pl-1 text-sm transition-colors hover:border-primary/40 hover:bg-accent"
                      >
                        <MemberAvatar person={p} size="sm" />
                        {personShortName(p)}
                        <span className="text-xs text-muted-foreground">{getMember(p)?.role}</span>
                      </Link>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              They’ll guide you on where things live, how to request assets, and how to survive the “urgent creative request” life.
            </p>
          </Tile>

          <Tile index={3} id="slack" className="scroll-mt-20">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <HashIcon className="size-4" />
              Slack channels
            </div>
            <ul className="flex flex-col divide-y">
              {slackChannels.map((c) => (
                <li key={c.name} className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0">
                  <span className="font-mono text-sm font-medium">#{c.name}</span>
                  <span className="text-sm text-muted-foreground">{c.purpose}</span>
                </li>
              ))}
            </ul>
          </Tile>
        </div>
      </div>

      <section className="mt-14">
        <SectionHeading
          title="Tools we use"
          description="The studio’s creative arsenal. Most were covered in an up-skilling session — look for the link."
          action={
            <Link href="/sessions" className="inline-flex items-center gap-1 text-sm text-primary underline-offset-4 hover:underline">
              All sessions <ArrowRightIcon className="size-3.5" />
            </Link>
          }
        />
        <div className="flex flex-col gap-10">
          {toolCategories.map((cat) => {
            const list = tools.filter((t) => t.category === cat)
            if (!list.length) return null
            return (
              <div key={cat}>
                <h3 className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                  {cat}
                  <span className="h-px flex-1 bg-border" />
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {list.map((t, i) => (
                    <div
                      key={t.name}
                      className="reveal group relative flex flex-col gap-2 rounded-2xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40"
                      style={{ "--i": i } as React.CSSProperties}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <ToolLogo name={t.name} />
                        <ArrowUpRightIcon className="size-4 shrink-0 self-start text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <div>
                        <a
                          href={t.href}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                        >
                          {t.name}
                        </a>
                      </div>
                      <p className="text-sm text-muted-foreground">{t.description}</p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-xs text-muted-foreground">
                        <span className="truncate font-mono">{hostOf(t.href)}</span>
                        {t.session ? (
                          <Link
                            href={`/sessions#${t.session}`}
                            className="relative z-10 inline-flex shrink-0 items-center gap-1 rounded-full border bg-background px-2 py-0.5 hover:border-primary/40 hover:text-foreground"
                            title={sessionTitle[t.session]}
                          >
                            <PresentationIcon className="size-3" />
                            Session
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </PageShell>
  )
}

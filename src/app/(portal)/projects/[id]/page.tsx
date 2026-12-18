import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { MemberAvatar } from "@/components/member-avatar"
import { PageShell, SectionHeading } from "@/components/page-header"
import { Tile } from "@/components/tile"
import { getMember } from "@/data/team"
import { getWorkProject, workKinds, workProjects } from "@/data/work"

export function generateStaticParams() {
  return workProjects.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  return { title: getWorkProject(id)?.name ?? "Project" }
}

function Person({ id }: { id: string }) {
  const m = getMember(id)
  return (
    <span className="inline-flex items-center gap-2">
      <MemberAvatar person={id} size="sm" />
      <span className="text-sm">{m?.name ?? id}</span>
    </span>
  )
}

export default async function WorkProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const p = getWorkProject(id)
  if (!p) notFound()
  return (
    <PageShell>
      <Link href="/projects" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeftIcon className="size-4" /> All projects
      </Link>
      <div className="mb-8 flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary">{workKinds[p.kind]}</Badge>
          <Badge variant="outline">{p.status}</Badge>
          <Badge variant="outline">{p.workflow} workflow</Badge>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{p.name}</h1>
        <p className="max-w-2xl text-muted-foreground">{p.summary}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Tile className="lg:col-span-2">
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">The team around it</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {p.team.map((m) => (
              <Person key={m} id={m} />
            ))}
          </div>
          <dl className="mt-5 grid gap-4 border-t pt-5 sm:grid-cols-2">
            <div>
              <dt className="mb-1.5 text-xs text-muted-foreground">Point of contact</dt>
              <dd className="text-sm">{p.poc.name}<span className="text-muted-foreground"> · {p.poc.role}</span></dd>
            </div>
            <div>
              <dt className="mb-1.5 text-xs text-muted-foreground">Who reviews</dt>
              <dd><Person id={p.reviewer} /></dd>
            </div>
          </dl>
        </Tile>
        <Tile>
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">Design history</h2>
          <ol className="flex flex-col gap-3">
            {p.history.map((h) => (
              <li key={h.when} className="text-sm">
                <span className="font-mono text-xs text-primary">{h.when}</span>
                <p className="mt-0.5 leading-relaxed text-muted-foreground">{h.note}</p>
              </li>
            ))}
          </ol>
        </Tile>
      </div>

      <section className="mt-10">
        <SectionHeading title="File index" />
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b text-xs text-muted-foreground">
              <tr>
                {["Piece", "Where it lives", "Owner", "Last touched", "Status"].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.files.map((f) => (
                <tr key={f.piece} className="border-b last:border-0">
                  <td className="px-4 py-3 font-medium">{f.piece}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {f.tool} · {f.where}
                    {f.href ? <ExternalLinkIcon className="ml-1 inline size-3" /> : null}
                  </td>
                  <td className="px-4 py-3"><Person id={f.owner} /></td>
                  <td className="px-4 py-3 text-muted-foreground">{f.updated}</td>
                  <td className="px-4 py-3"><Badge variant="outline">{f.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          The hub holds the index, not the files. Sample entries: links go in once real files are added.
        </p>
      </section>
    </PageShell>
  )
}

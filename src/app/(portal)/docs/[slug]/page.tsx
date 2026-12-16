import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon, ClockIcon, UserIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { PageShell } from "@/components/page-header"
import { getDoc, studioDocs, type DocBlock } from "@/data/docs"

export function generateStaticParams() {
  return studioDocs.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  return { title: getDoc(slug)?.title ?? "Doc" }
}

function Block({ block }: { block: DocBlock }) {
  switch (block.type) {
    case "p":
      return <p className="leading-7 text-pretty">{block.text}</p>
    case "list":
      return (
        <ul className="list-disc space-y-2 pl-5 leading-7 marker:text-brand">
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )
    case "steps":
      return (
        <ol className="grid gap-3 sm:grid-cols-2">
          {block.items.map((s, i) => (
            <li key={s.title} className="rounded-2xl border bg-card p-4">
              <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1 font-semibold">{s.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      )
    case "callout":
      return (
        <div className="rounded-2xl border-l-2 border-brand bg-surface p-4">
          <p className="text-sm font-semibold">{block.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{block.text}</p>
        </div>
      )
    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                {block.head.map((h) => (
                  <th key={h} className="px-4 py-2.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {block.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={c} className={i === 0 ? "px-4 py-3 font-medium" : "px-4 py-3 text-muted-foreground"}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = getDoc(slug)
  if (!doc) notFound()
  const others = studioDocs.filter((d) => d.slug !== doc.slug)

  return (
    <PageShell>
      <Link
        href="/resources"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        Resources
      </Link>

      <header className="reveal mb-10 max-w-3xl">
        <p className="mb-3 flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          <span className="kv-hairline h-[3px] w-6 rounded-full" />
          Product design
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{doc.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{doc.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {doc.status === "draft" ? <Badge variant="outline">Draft</Badge> : null}
          <span className="flex items-center gap-1.5">
            <UserIcon className="size-4" />
            {doc.owner}
          </span>
          <span className="flex items-center gap-1.5">
            <ClockIcon className="size-4" />
            {doc.readMinutes} min read
          </span>
          <span>Updated {doc.updated}</span>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[14rem_1fr]">
        <nav className="hidden lg:block" aria-label="On this page">
          <div className="sticky top-24">
            <p className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">On this page</p>
            <ul className="flex flex-col gap-1 border-l">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-muted-foreground transition-colors hover:border-brand hover:text-foreground"
                  >
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <article className="max-w-3xl space-y-12">
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight">{s.heading}</h2>
              {s.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </section>
          ))}
        </article>
      </div>

      <section className="mt-16 border-t pt-10">
        <p className="mb-4 text-sm font-medium text-muted-foreground">More from the playbook</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {others.slice(0, 3).map((d) => (
            <Link
              key={d.slug}
              href={`/docs/${d.slug}`}
              className="group flex items-center justify-between gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40"
            >
              <span>
                <span className="block font-semibold">{d.title}</span>
                <span className="block text-sm text-muted-foreground">{d.description}</span>
              </span>
              <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  )
}

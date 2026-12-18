import type { Metadata } from "next"
import { PageHeader, PageShell } from "@/components/page-header"
import { WorkBoard } from "@/components/work/work-board"

export const metadata: Metadata = { title: "Projects" }

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="What we make" title="Every product, tool and client project." />
      <WorkBoard />
      <p className="mt-10 max-w-2xl text-sm text-muted-foreground">
        Sample projects for now. Client detail stays hidden until we agree who can see it.
      </p>
    </PageShell>
  )
}

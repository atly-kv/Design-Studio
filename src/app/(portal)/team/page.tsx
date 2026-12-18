import type { Metadata } from "next"
import { PageHeader, PageShell } from "@/components/page-header"
import { TeamBody } from "@/components/about/team-body"
import { team } from "@/data/team"

export const metadata: Metadata = { title: "Team" }

export default function TeamPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Meet the crew" title={`${team.length} designers. One studio.`} />
      <TeamBody />
    </PageShell>
  )
}

import type { Metadata } from "next"
import { Suspense } from "react"
import { PageHeader, PageShell } from "@/components/page-header"
import { SkillsLibrary } from "@/components/skills/skills-library"

export const metadata: Metadata = { title: "Skills" }

export default function SkillsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Skills for Claude and ChatGPT"
        title="The tools worth knowing."
      />
      <Suspense fallback={null}>
        <SkillsLibrary />
      </Suspense>
    </PageShell>
  )
}

import type { Metadata } from "next"
import { PageHeader, PageShell } from "@/components/page-header"
import { HowWeWork } from "@/components/work/how-we-work"

export const metadata: Metadata = { title: "How we work" }

export default function HowWeWorkPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Learn" title="How we work, by kind of job and by craft." />
      <HowWeWork />
      <p className="mt-12 max-w-2xl text-sm text-muted-foreground">
        Draft working agreements. Confirm each with the people who run it before treating it as policy.
      </p>
    </PageShell>
  )
}

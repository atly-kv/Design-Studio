import type { Metadata } from "next"
import { PageHeader, PageShell } from "@/components/page-header"
import { CultureBody } from "@/components/about/culture-body"

export const metadata: Metadata = { title: "Culture" }

export default function CulturePage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Chill out at KV Design Studio" title="We work hard on pixels. We chill hard too." />
      <CultureBody />
    </PageShell>
  )
}

import type { Metadata } from "next"
import { PageHeader, PageShell } from "@/components/page-header"
import { CredentialsVault } from "@/components/credentials/credentials-vault"

export const metadata: Metadata = { title: "Software logins" }

export default function CredentialsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Paid tools"
        title="Software logins."
      />
      <CredentialsVault />
      <p className="mt-10 max-w-2xl text-sm text-muted-foreground">
        Keep these inside the team. Please don’t share them outside KeyValue, post them in public channels, or
        use them for personal work. Tell the team before changing a shared password.
      </p>
    </PageShell>
  )
}

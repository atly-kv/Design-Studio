import type { Metadata } from "next"
import { Suspense } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { KvLockup } from "@/components/kv-logo"
import { MemberAvatar } from "@/components/member-avatar"
import { SignInPanel } from "@/components/auth/sign-in-panel"
import { Skeleton } from "@/components/ui/skeleton"
import { team } from "@/data/team"
import { auth } from "@/lib/auth"
import {
  allowedEmailDomains,
  devLoginEnabled,
  googleConfigured,
} from "@/lib/auth-config"

export const metadata: Metadata = { title: "Sign in" }

/** Only same-site paths, so `?next=` can't bounce people to another site. */
function safeNext(value: string | string[] | undefined) {
  const next = Array.isArray(value) ? value[0] : value
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\")
    ? next
    : "/"
}

async function SignInOptions({ searchParams }: Pick<PageProps<"/sign-in">, "searchParams">) {
  await connection()
  const params = await searchParams
  const next = safeNext(params.next)

  const session = await auth.api.getSession({ headers: await headers() })
  if (session) redirect(next)

  const error = Array.isArray(params.error) ? params.error[0] : params.error
  return (
    <SignInPanel
      next={next}
      error={error ?? null}
      domain={allowedEmailDomains[0]!}
      google={googleConfigured}
      devLogin={devLoginEnabled}
    />
  )
}

function PanelSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-hidden>
      <Skeleton className="h-11 w-full rounded-xl" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  )
}

const mosaic = team.filter((m) => m.photo).slice(0, 18)

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <main className="grid min-h-[100dvh] lg:grid-cols-[1.05fr_1fr]">
      {/* Brand side */}
      <section className="relative hidden overflow-hidden border-r bg-surface lg:flex lg:flex-col">
        <div className="bg-dot-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="relative flex flex-1 flex-col justify-between p-10 xl:p-14">
          <KvLockup />

          <div className="max-w-md">
            <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              KeyValue Design Studio
            </p>
            <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-balance xl:text-5xl">
              Process, people and skills, in one place.
            </h1>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted-foreground">
              Onboarding, the design process, every up-skilling session and the
              skills library for graphic, motion, visual and product designers.
            </p>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="grid grid-cols-6 gap-2" aria-hidden>
              {mosaic.map((m, i) => (
                <div
                  key={m.id}
                  className="reveal"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <MemberAvatar
                    person={m.id}
                    className="size-11 ring-2 ring-background grayscale-[35%] transition hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
            <p className="shrink-0 text-right text-xs leading-relaxed text-muted-foreground">
              {team.length} designers
              <br />
              one studio
            </p>
          </div>
        </div>
        <div className="kv-hairline relative h-px" aria-hidden />
      </section>

      {/* Sign-in side */}
      <section className="flex flex-col px-6 py-10 sm:px-10">
        <KvLockup className="lg:hidden" />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h2 className="text-2xl font-semibold tracking-tight">Sign in</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The portal is for the KeyValue team. Use your work Google account.
          </p>
          <div className="mt-8">
            <Suspense fallback={<PanelSkeleton />}>
              <SignInOptions searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground lg:text-left">
          Trouble signing in? Ask in{" "}
          <span className="font-medium text-foreground">#design-studio</span> on Slack.
        </p>
      </section>
    </main>
  )
}

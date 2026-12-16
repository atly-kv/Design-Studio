"use client"

import * as React from "react"
import { CircleAlertIcon, LoaderCircleIcon, WrenchIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { MemberAvatar } from "@/components/member-avatar"
import { disciplines, team } from "@/data/team"
import { authClient } from "@/lib/auth-client"
import { api } from "@/lib/fetcher"

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[18px]">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.94-2.92l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.28A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.28v-3.1H1.28a12 12 0 0 0 0 10.76l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.53 11.53 0 0 0 12 0 12 12 0 0 0 1.28 6.62l4.01 3.1C6.23 6.88 8.88 4.77 12 4.77Z"
      />
    </svg>
  )
}

function errorMessage(code: string, domain: string) {
  const c = code.toLowerCase()
  if (c.includes("access_denied")) return "Google sign-in was cancelled."
  return `That account can’t sign in here. Use your @${domain} Google account.`
}

const noopSubscribe = () => () => {}

export function SignInPanel({
  next,
  error,
  domain,
  google,
  devLogin,
}: {
  next: string
  error: string | null
  domain: string
  google: boolean
  devLogin: boolean
}) {
  // cmdk only counts its items after mount, so hide "no results" until then.
  const hydrated = React.useSyncExternalStore(noopSubscribe, () => true, () => false)
  const [pending, setPending] = React.useState<string | null>(null)
  const [failure, setFailure] = React.useState<string | null>(
    error ? errorMessage(error, domain) : null
  )

  async function continueWithGoogle() {
    setPending("google")
    setFailure(null)
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: next,
      errorCallbackURL: "/sign-in",
    })
    // On success the browser is already on its way to Google.
    if (error) {
      setPending(null)
      setFailure(error.message ?? "Couldn’t reach Google. Try again.")
    }
  }

  async function signInAs(memberId: string) {
    setPending(memberId)
    setFailure(null)
    try {
      await api("/api/dev-login", { method: "POST", json: { memberId } })
      // Full navigation so the proxy and every hook see the new session.
      window.location.assign(next)
    } catch (e) {
      setPending(null)
      setFailure(e instanceof Error ? e.message : "Couldn’t sign in. Try again.")
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {failure ? (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>Couldn’t sign you in</AlertTitle>
          <AlertDescription>{failure}</AlertDescription>
        </Alert>
      ) : null}

      {google ? (
        <div className="flex flex-col gap-3">
          <Button
            size="lg"
            variant="outline"
            onClick={continueWithGoogle}
            disabled={pending !== null}
            className="h-11 gap-3 rounded-xl text-[15px] active:scale-[0.99]"
          >
            {pending === "google" ? (
              <LoaderCircleIcon className="size-[18px] animate-spin" />
            ) : (
              <GoogleIcon />
            )}
            Continue with Google
          </Button>
          <p className="text-xs text-muted-foreground">
            Only <span className="font-medium text-foreground">@{domain}</span> accounts can
            sign in.
          </p>
        </div>
      ) : !devLogin ? (
        <Alert>
          <WrenchIcon />
          <AlertTitle>Sign-in isn’t set up yet</AlertTitle>
          <AlertDescription>
            Google sign-in needs a <code>GOOGLE_CLIENT_ID</code> and{" "}
            <code>GOOGLE_CLIENT_SECRET</code>. See the README.
          </AlertDescription>
        </Alert>
      ) : null}

      {devLogin ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              Development only
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {google
              ? "Sign in as a teammate to test without Google."
              : "Google isn’t configured on this machine yet. Sign in as a teammate to try the portal."}{" "}
            Turned off automatically in production.
          </p>
          <Command className="rounded-xl border">
            <CommandInput placeholder="Sign in as…" />
            <CommandList className="max-h-64">
              {hydrated ? <CommandEmpty>No one by that name.</CommandEmpty> : null}
              <CommandGroup>
                {team.map((m) => (
                  <CommandItem
                    key={m.id}
                    value={`${m.name} ${m.nickname} ${m.role}`}
                    disabled={pending !== null}
                    onSelect={() => signInAs(m.id)}
                  >
                    <MemberAvatar person={m.id} size="sm" />
                    <span className="flex-1 truncate">{m.name}</span>
                    {pending === m.id ? (
                      <LoaderCircleIcon className="size-4 animate-spin text-muted-foreground" />
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {disciplines[m.discipline].short}
                      </span>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      ) : null}
    </div>
  )
}

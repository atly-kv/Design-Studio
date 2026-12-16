"use client"

import { UpNext } from "@/components/home/up-next"
import { useNow } from "@/hooks/use-now"
import { accountShortName } from "@/components/member-avatar"
import { useMe } from "@/lib/data"
import { greeting } from "@/lib/schedule"

export function HomeHero() {
  const now = useNow()
  const { me } = useMe()
  const date = now ? new Date(now) : null

  return (
    <section className="reveal grid items-end gap-6 border-b border-border pb-6 lg:grid-cols-[1fr_auto] lg:gap-12">
      <div>
        <p className="mb-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          {date
            ? date.toLocaleDateString(undefined, {
                weekday: "long",
                day: "numeric",
                month: "long",
              })
            : "KV Design Studio"}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {date ? (
            <>
              {greeting(date)}
              {me ? `, ${accountShortName(me)}` : ""}.
            </>
          ) : (
            <>Welcome to the studio.</>
          )}{" "}
          <span className="text-[#03aeee]">What are we making today?</span>
        </h1>
      </div>

      <UpNext compact className="border-0 bg-transparent p-0 lg:w-[26rem]" />
    </section>
  )
}

"use client"

import Link from "next/link"
import { ArrowUpRightIcon, CheckIcon, PartyPopperIcon, RotateCcwIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { onboardingChecklist, onboardingItemIds } from "@/data/onboarding"
import { useOnboarding } from "@/lib/data"
import { cn } from "@/lib/utils"

export function OnboardingChecklist() {
  const { done, setItem, reset } = useOnboarding()
  const hydrated = done !== undefined
  const total = onboardingItemIds.length
  const count = done?.length ?? 0
  const pct = Math.round((count / total) * 100)
  const nextId = onboardingItemIds.find((id) => !done?.includes(id))

  const toggle = async (id: string, checked: boolean) => {
    const finishing = checked && !done?.includes(id) && count + 1 === total
    const ok = await setItem(id, checked)
    if (ok && finishing) {
      toast.success("Onboarding complete. Welcome to the crew!", {
        description: "Get ready for a wave of “Welcome” messages.",
      })
    }
  }

  return (
    <div className="rounded-2xl border bg-card">
      <div className="sticky top-14 z-10 rounded-t-2xl border-b bg-card/90 p-5 backdrop-blur sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Your checklist</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">
              {count === total ? (
                <span className="flex items-center gap-2">
                  <PartyPopperIcon className="size-6 text-brand-red" />
                  All done
                </span>
              ) : (
                <>
                  <span className="font-mono tabular-nums">{count}</span>
                  <span className="text-muted-foreground"> / {total} steps</span>
                </>
              )}
            </p>
          </div>
          {count > 0 ? (
            <Button variant="ghost" size="sm" onClick={reset}>
              <RotateCcwIcon data-icon="inline-start" />
              Reset
            </Button>
          ) : null}
        </div>
        <Progress value={pct} className="mt-4 h-1.5" aria-label="Onboarding progress" />
      </div>

      <div className="divide-y">
        {onboardingChecklist.map((group) => {
          const groupDone = group.items.filter((i) => done?.includes(i.id)).length
          return (
            <section key={group.id} className="p-5 sm:p-6">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border text-xs",
                      groupDone === group.items.length
                        ? "border-primary bg-primary text-primary-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {groupDone === group.items.length ? (
                      <CheckIcon className="size-3.5" />
                    ) : (
                      onboardingChecklist.indexOf(group) + 1
                    )}
                  </span>
                  <div>
                  <h3 className="font-semibold">{group.title}</h3>
                  <p className="text-sm text-muted-foreground">{group.description}</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {groupDone}/{group.items.length}
                </span>
              </div>
              <ul className="-mx-2 flex flex-col">
                {group.items.map((item) => {
                  const checked = done?.includes(item.id) ?? false
                  const inputId = `onb-${item.id}`
                  return (
                    <li
                      key={item.id}
                      className={cn(
                        "group flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-muted/60",
                        checked && "opacity-70",
                        item.id === nextId && "bg-accent/60 ring-1 ring-primary/25"
                      )}
                    >
                      <Checkbox
                        id={inputId}
                        checked={checked}
                        disabled={!hydrated}
                        onCheckedChange={(v) => toggle(item.id, v === true)}
                        className="mt-0.5 size-5 rounded-md"
                      />
                      <div className="min-w-0 flex-1">
                        <label
                          htmlFor={inputId}
                          className={cn(
                            "cursor-pointer text-sm font-medium decoration-muted-foreground/60",
                            checked && "line-through"
                          )}
                        >
                          {item.title}
                        </label>
                        {item.id === nextId ? (
                          <span className="ml-2 rounded-full bg-primary px-2 py-0.5 align-middle text-[10px] font-medium text-primary-foreground">
                            Next up
                          </span>
                        ) : null}
                        {item.detail ? (
                          <p className="mt-0.5 text-sm text-muted-foreground">{item.detail}</p>
                        ) : null}
                      </div>
                      {item.href ? (
                        <Button
                          asChild
                          variant="ghost"
                          size="icon-sm"
                          className="opacity-60 group-hover:opacity-100"
                        >
                          <Link href={item.href} aria-label={`Open ${item.title}`}>
                            <ArrowUpRightIcon />
                          </Link>
                        </Button>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}

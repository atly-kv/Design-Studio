"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  ArrowUpRightIcon,
  FileTextIcon,
  HashIcon,
  MoonIcon,
  PresentationIcon,
  SearchIcon,
  SparklesIcon,
  SunIcon,
  WrenchIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { MemberAvatar, personName } from "@/components/member-avatar"
import { navItems } from "@/lib/nav"
import { team } from "@/data/team"
import { sessionsByDateDesc, formatSessionDate } from "@/data/sessions"
import { platforms } from "@/data/skills"
import { useSkills } from "@/lib/data"
import { productDesignDocs, tools } from "@/data/resources"
import { slackChannels } from "@/data/studio"

/** Every typed word must appear somewhere; earlier matches rank higher. */
function filterItems(value: string, search: string) {
  const v = value.toLowerCase()
  const tokens = search.toLowerCase().split(/\s+/).filter(Boolean)
  if (!tokens.every((t) => v.includes(t))) return 0
  return 1 - Math.min(v.indexOf(tokens[0]!), 200) / 400
}

export function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()
  const { skills } = useSkills()
  const { setTheme, resolvedTheme } = useTheme()

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === "/" && !open) {
        const t = e.target as HTMLElement | null
        if (t && (t.isContentEditable || /input|textarea|select/i.test(t.tagName)))
          return
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  const run = React.useCallback((fn: () => void) => {
    setOpen(false)
    fn()
  }, [])

  const openExternal = (href: string) =>
    window.open(href, "_blank", "noopener,noreferrer")

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="h-9 min-w-0 flex-1 justify-start gap-2 rounded-lg sm:flex-none bg-muted/40 px-3 font-normal text-muted-foreground shadow-none hover:bg-muted/70 sm:w-64 lg:w-80"
      >
        <SearchIcon className="size-4" />
        <span className="hidden sm:inline">Search people, sessions, skills…</span>
        <span className="sm:hidden">Search</span>
        <KbdGroup className="ml-auto hidden sm:flex">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search the studio"
        description="Search pages, people, sessions, skills and resources"
        className="sm:max-w-xl"
      >
        <Command filter={filterItems}>
        <CommandInput placeholder="Search the studio…" />
        <CommandList className="max-h-[min(60vh,480px)]">
          <CommandEmpty>Nothing found. Try a name, a tool or a topic.</CommandEmpty>

          <CommandGroup heading="Pages">
            {navItems.map((item) => (
              <CommandItem
                key={item.href}
                value={`page ${item.title} ${item.description}`}
                onSelect={() => run(() => router.push(item.href))}
              >
                <item.icon />
                <span>{item.title}</span>
                <span className="ml-2 truncate text-xs text-muted-foreground">
                  {item.description}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />
          <CommandGroup heading="People">
            {team.map((m) => (
              <CommandItem
                key={m.id}
                value={`person ${m.name} ${m.nickname} ${m.role} ${m.superpowers
                  .map((s) => s.topic)
                  .join(" ")}`}
                onSelect={() => run(() => router.push(`/team?member=${m.id}`))}
              >
                <MemberAvatar person={m.id} size="sm" />
                <span>{m.name}</span>
                <span className="ml-2 truncate text-xs text-muted-foreground">
                  {m.role}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />
          <CommandGroup heading="Up-skilling sessions">
            {sessionsByDateDesc.map((s) => {
              const d = formatSessionDate(s.date)
              return (
                <CommandItem
                  key={s.id}
                  value={`session ${s.title} ${s.speakers.map(personName).join(" ")} ${s.topics.join(" ")}`}
                  onSelect={() => run(() => router.push(`/sessions#${s.id}`))}
                >
                  <PresentationIcon />
                  <span className="truncate">{s.title}</span>
                  <CommandShortcut className="tracking-normal">
                    {d.day} {d.month} {d.year}
                  </CommandShortcut>
                </CommandItem>
              )
            })}
          </CommandGroup>

          <CommandSeparator />
          <CommandGroup heading="Skills">
            {skills.map((k) => (
              <CommandItem
                key={k.id}
                value={`skill ${k.name} ${platforms[k.platform].label}`}
                onSelect={() => run(() => router.push("/skills"))}
              >
                <SparklesIcon />
                <span className="truncate">{k.name}</span>
                <CommandShortcut className="tracking-normal">
                  {platforms[k.platform].label}
                </CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />
          <CommandGroup heading="Docs & tools">
            {productDesignDocs.map((d) => (
              <CommandItem
                key={d.href}
                value={`doc ${d.title} ${d.description}`}
                onSelect={() =>
                  run(() =>
                    d.internal ? router.push(d.internal) : openExternal(d.href)
                  )
                }
              >
                <FileTextIcon />
                <span>{d.title}</span>
                {!d.internal ? <CommandShortcut>
                  <ArrowUpRightIcon className="size-3.5" />
                </CommandShortcut> : null}
              </CommandItem>
            ))}
            {tools.map((t) => (
              <CommandItem
                key={t.href}
                value={`tool ${t.name} ${t.description} ${t.category}`}
                onSelect={() => run(() => openExternal(t.href))}
              >
                <WrenchIcon />
                <span>{t.name}</span>
                <CommandShortcut>
                  <ArrowUpRightIcon className="size-3.5" />
                </CommandShortcut>
              </CommandItem>
            ))}
            {slackChannels.map((c) => (
              <CommandItem
                key={c.name}
                value={`slack channel ${c.name} ${c.purpose}`}
                onSelect={() => run(() => router.push("/resources#slack"))}
              >
                <HashIcon />
                <span>{c.name}</span>
                <span className="ml-2 truncate text-xs text-muted-foreground">
                  {c.purpose}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />
          <CommandGroup heading="Preferences">
            <CommandItem
              value="toggle theme dark light mode"
              onSelect={() =>
                run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))
              }
            >
              {resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
              <span>Switch to {resolvedTheme === "dark" ? "light" : "dark"} mode</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

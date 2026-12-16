"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { KvMark } from "@/components/kv-logo"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { CommandMenu } from "@/components/command-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { findNavItem } from "@/lib/nav"

export function SiteHeader() {
  const pathname = usePathname()
  const current = findNavItem(pathname)

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur-md supports-[backdrop-filter]:bg-background/65 sm:px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-1 data-[orientation=vertical]:h-4" />
      <Link href="/" aria-label="KV Design Studio home" className="shrink-0 md:hidden">
        <KvMark className="size-6" />
      </Link>
      <div className="hidden min-w-0 items-center gap-2 text-sm md:flex">
        <span className="text-muted-foreground">Design Studio</span>
        <span className="text-muted-foreground/50">/</span>
        <span className="truncate font-medium">{current?.title ?? "Home"}</span>
      </div>
      <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-1.5 md:flex-none">
        <CommandMenu />
        <ThemeToggle />
      </div>
    </header>
  )
}

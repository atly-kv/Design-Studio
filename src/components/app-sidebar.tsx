"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRightIcon } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { KvLockup, KvMark } from "@/components/kv-logo"
import { UserMenu } from "@/components/user-menu"
import { navGroups } from "@/lib/nav"
import { useOnboarding } from "@/lib/data"
import { onboardingItemIds } from "@/data/onboarding"

function OnboardingBadge({ className }: { className?: string }) {
  const { done } = useOnboarding()
  if (!done) return null
  const count = done.length
  if (count >= onboardingItemIds.length) return null
  return (
    <SidebarMenuBadge className={`${className ?? ""} font-mono text-[10px] text-muted-foreground tabular-nums`}>
      {count}/{onboardingItemIds.length}
    </SidebarMenuBadge>
  )
}

export function AppSidebar() {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()
  const [collapsed, setCollapsed] = React.useState<Record<string, boolean>>({})

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader className="h-14 justify-center border-b border-sidebar-border/60">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              size="lg"
              tooltip="KV Design Studio"
              className="hover:bg-transparent active:bg-transparent"
            >
              <Link href="/" onClick={() => setOpenMobile(false)}>
                <KvMark className="hidden size-6 group-data-[collapsible=icon]:block" />
                <KvLockup className="group-data-[collapsible=icon]:hidden" />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="pt-2">
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="text-[11px] tracking-wider uppercase">
              {group.label}
            </SidebarGroupLabel>
            <SidebarMenu>
              {group.items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href)
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={item.title}
                      className="relative data-[active=true]:before:absolute data-[active=true]:before:inset-y-1.5 data-[active=true]:before:-left-2 data-[active=true]:before:w-[3px] data-[active=true]:before:rounded-full data-[active=true]:before:bg-primary group-data-[collapsible=icon]:data-[active=true]:before:hidden"
                    >
                      <Link href={item.href} onClick={() => setOpenMobile(false)}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                    {item.href === "/onboarding" ? <OnboardingBadge className={item.children ? "right-7" : undefined} /> : null}
                    {item.children ? (
                      <SidebarMenuAction
                        aria-label={`${collapsed[item.href] ? "Expand" : "Collapse"} ${item.title}`}
                        aria-expanded={!collapsed[item.href]}
                        onClick={() => setCollapsed((c) => ({ ...c, [item.href]: !c[item.href] }))}
                      >
                        <ChevronRightIcon className={collapsed[item.href] ? "" : "rotate-90"} />
                      </SidebarMenuAction>
                    ) : null}
                    {item.children && active && !collapsed[item.href] ? (
                      <SidebarMenuSub>
                        {item.children.map((c) => (
                          <SidebarMenuSubItem key={c.href}>
                            <SidebarMenuSubButton asChild isActive={pathname === c.href}>
                              <Link href={c.href} onClick={() => setOpenMobile(false)}>
                                <span>{c.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    ) : null}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border/60">
        <UserMenu />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

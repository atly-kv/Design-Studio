"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useSWRConfig } from "swr"
import {
  CheckIcon,
  ChevronsUpDownIcon,
  IdCardIcon,
  LinkIcon,
  LogOutIcon,
  EyeIcon,
  ShieldCheckIcon,
  UserRoundIcon,
} from "lucide-react"
import { toast } from "sonner"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  CommandDialog,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { AccountAvatar, MemberAvatar } from "@/components/member-avatar"
import { disciplines, team } from "@/data/team"
import { authClient } from "@/lib/auth-client"
import { setViewAsMember, useMe } from "@/lib/data"

function LinkProfileDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { me, linkMember } = useMe()

  async function choose(memberId: string | null) {
    onOpenChange(false)
    const ok = await linkMember(memberId)
    if (!ok) return
    const member = team.find((m) => m.id === memberId)
    toast.success(
      member
        ? `Linked to ${member.nickname}’s profile`
        : "Profile unlinked. You can link it again any time."
    )
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Which of these is you?"
      description="Link your account to your team profile"
      className="sm:max-w-md"
    >
      <Command>
        <CommandInput placeholder="Find yourself…" />
        <CommandList className="max-h-80">
          <CommandEmpty>No one by that name.</CommandEmpty>
          <CommandGroup heading="Team">
            {team.map((m) => (
              <CommandItem
                key={m.id}
                value={`${m.name} ${m.nickname}`}
                onSelect={() => choose(m.id)}
              >
                <MemberAvatar person={m.id} size="sm" />
                <span className="flex-1 truncate">{m.name}</span>
                <span className="text-xs text-muted-foreground">
                  {disciplines[m.discipline].short}
                </span>
                {me?.memberId === m.id ? <CheckIcon className="size-4 text-primary" /> : null}
              </CommandItem>
            ))}
          </CommandGroup>
          {me?.memberId ? (
            <CommandGroup>
              <CommandItem value="unlink not on the list" onSelect={() => choose(null)}>
                I’m not on the list yet
              </CommandItem>
            </CommandGroup>
          ) : null}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

export function UserMenu() {
  const { me, member, realAdmin, viewAsMember } = useMe()
  const { isMobile, state, setOpenMobile } = useSidebar()
  const [linking, setLinking] = React.useState(false)
  const router = useRouter()
  const { mutate } = useSWRConfig()

  async function signOut() {
    await authClient.signOut()
    // Forget the previous person's data before anyone else signs in here.
    await mutate(() => true, undefined, { revalidate: false })
    router.replace("/sign-in")
  }

  if (!me) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <div className="flex h-12 items-center gap-2 px-2 group-data-[collapsible=icon]:px-0">
            <Skeleton className="size-8 shrink-0 rounded-full" />
            <div className="grid flex-1 gap-1.5 group-data-[collapsible=icon]:hidden">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-2.5 w-28" />
            </div>
          </div>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }

  const displayName = member?.nickname ?? me.name

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              tooltip={displayName}
              className="data-[state=open]:bg-sidebar-accent"
            >
              <span className="relative">
                <AccountAvatar person={me} className="size-8" />
                {!member ? (
                  <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-sidebar bg-brand" />
                ) : null}
              </span>
              <span className="grid flex-1 text-left leading-tight">
                <span className="truncate text-sm font-medium">{displayName}</span>
                {member ? (
                  <span className="truncate text-xs text-muted-foreground">{member.role}</span>
                ) : (
                  <span className="truncate text-xs text-primary">Link your team profile</span>
                )}
              </span>
              <ChevronsUpDownIcon className="ml-auto size-4 text-muted-foreground" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side={isMobile ? "top" : state === "collapsed" ? "right" : "top"}
            align={isMobile || state !== "collapsed" ? "start" : "end"}
            sideOffset={6}
            className="w-(--radix-dropdown-menu-trigger-width) min-w-60"
          >
            <DropdownMenuLabel className="flex items-center gap-2.5 py-2 font-normal">
              <AccountAvatar person={me} className="size-9" />
              <span className="grid min-w-0 leading-tight">
                <span className="truncate text-sm font-medium text-foreground">{me.name}</span>
                <span className="truncate text-xs text-muted-foreground">{me.email}</span>
              </span>
            </DropdownMenuLabel>
            {realAdmin ? (
              <div className="flex items-center gap-1.5 px-2 pb-2 text-xs text-muted-foreground">
                <ShieldCheckIcon className="size-3.5 text-primary" />
                {viewAsMember ? "Studio admin, previewing as a member" : "Studio admin"}
              </div>
            ) : null}
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {member ? (
                <DropdownMenuItem asChild>
                  <Link href={`/team?member=${member.id}`} onClick={() => setOpenMobile(false)}>
                    <IdCardIcon />
                    View my profile
                  </Link>
                </DropdownMenuItem>
              ) : null}
              {!member || realAdmin ? (
                <DropdownMenuItem onSelect={() => setLinking(true)}>
                  {member ? <UserRoundIcon /> : <LinkIcon />}
                  {member ? "Change linked profile" : "Link your team profile"}
                </DropdownMenuItem>
              ) : null}
              {realAdmin ? (
                <DropdownMenuItem onSelect={() => setViewAsMember(!viewAsMember)}>
                  <EyeIcon />
                  <span className="flex-1">View as member</span>
                  {viewAsMember ? <CheckIcon className="size-4 text-primary" /> : null}
                </DropdownMenuItem>
              ) : null}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={signOut}>
              <LogOutIcon />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <LinkProfileDialog open={linking} onOpenChange={setLinking} />
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

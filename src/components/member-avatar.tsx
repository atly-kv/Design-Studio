import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getMember, initials } from "@/data/team"
import { cn } from "@/lib/utils"

const fallbackTones = [
  "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
  "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
  "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
]

function toneFor(name: string) {
  let h = 0
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return fallbackTones[h % fallbackTones.length]
}

/**
 * Avatar for a team member id, or a guest speaker's plain name.
 */
export function MemberAvatar({
  person,
  size = "default",
  className,
}: {
  person: string
  size?: "sm" | "default" | "lg"
  className?: string
}) {
  const member = getMember(person)
  const name = member?.name ?? person
  return (
    <Avatar size={size} className={className}>
      {member?.photo ? <AvatarImage src={member.photo} alt={name} /> : null}
      <AvatarFallback className={cn("font-medium", toneFor(name))}>
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  )
}

export function personName(person: string) {
  return getMember(person)?.name ?? person
}

export function personShortName(person: string) {
  return getMember(person)?.nickname ?? person
}

/**
 * Avatar for a signed-in account: the team photo when the account is linked
 * to a team member, otherwise the Google photo or initials.
 */
export function AccountAvatar({
  person,
  size = "default",
  className,
}: {
  person: { name: string; memberId: string | null; image: string | null }
  size?: "sm" | "default" | "lg"
  className?: string
}) {
  if (person.memberId && getMember(person.memberId)) {
    return <MemberAvatar person={person.memberId} size={size} className={className} />
  }
  return (
    <Avatar size={size} className={className}>
      {person.image ? (
        <AvatarImage src={person.image} alt={person.name} referrerPolicy="no-referrer" />
      ) : null}
      <AvatarFallback className={cn("font-medium", toneFor(person.name))}>
        {initials(person.name)}
      </AvatarFallback>
    </Avatar>
  )
}

/** Display name for an account: the team nickname when linked. */
export function accountShortName(person: { name: string; memberId: string | null }) {
  const member = person.memberId ? getMember(person.memberId) : undefined
  return member?.nickname ?? person.name.split(" ")[0] ?? person.name
}

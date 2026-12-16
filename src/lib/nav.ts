import {
  BookOpenIcon,
  CalendarDaysIcon,
  CompassIcon,
  GraduationCapIcon,
  KeyRoundIcon,
  HouseIcon,
  LayersIcon,
  NotebookPenIcon,
  type LucideIcon,
  PartyPopperIcon,
  PresentationIcon,
  RocketIcon,
  SparklesIcon,
  UsersIcon,
} from "lucide-react"

export type NavItem = {
  title: string
  href: string
  icon: LucideIcon
  description: string
}

export type NavGroup = { label: string; items: NavItem[] }

export const navGroups: NavGroup[] = [
  {
    label: "Studio",
    items: [
      {
        title: "Home",
        href: "/",
        icon: HouseIcon,
        description: "Today at the studio",
      },
      {
        title: "Calendar",
        href: "/calendar",
        icon: CalendarDaysIcon,
        description: "Meetings, sessions, celebrations and trips",
      },
      {
        title: "About the Studio",
        href: "/about",
        icon: CompassIcon,
        description: "Mission, approach and priorities",
      },
      {
        title: "Team",
        href: "/team",
        icon: UsersIcon,
        description: "The crew, and who to ask for what",
      },
      {
        title: "Culture",
        href: "/culture",
        icon: PartyPopperIcon,
        description: "Rituals, trips and team lunches",
      },
    ],
  },
  {
    label: "Learn",
    items: [
      {
        title: "Onboarding",
        href: "/onboarding",
        icon: RocketIcon,
        description: "Welcome to KV Design Studio",
      },
      {
        title: "Design Process",
        href: "/process",
        icon: LayersIcon,
        description: "Ideate, Create, Validate",
      },
      {
        title: "Up-skilling Sessions",
        href: "/sessions",
        icon: PresentationIcon,
        description: "Talks, recordings and resources",
      },
      {
        title: "Courses",
        href: "/courses",
        icon: GraduationCapIcon,
        description: "Licensed online courses",
      },
      {
        title: "Blog",
        href: "/blog",
        icon: NotebookPenIcon,
        description: "Posts from the studio, reviewed by the team",
      },
      {
        title: "Skills",
        href: "/skills",
        icon: SparklesIcon,
        description: "Claude and ChatGPT skills for design work",
      },
    ],
  },
  {
    label: "Toolkit",
    items: [
      {
        title: "Resources",
        href: "/resources",
        icon: BookOpenIcon,
        description: "Docs, tools and Slack channels",
      },
      {
        title: "Software logins",
        href: "/credentials",
        icon: KeyRoundIcon,
        description: "Shared logins for paid tools",
      },
    ],
  },
]

export const navItems = navGroups.flatMap((g) => g.items)

export function findNavItem(pathname: string) {
  return (
    navItems.find((i) => i.href === pathname) ??
    navItems
      .filter((i) => i.href !== "/")
      .find((i) => pathname.startsWith(i.href))
  )
}

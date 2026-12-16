export type ChecklistItem = {
  id: string
  title: string
  detail?: string
  href?: string
}

export type ChecklistGroup = {
  id: string
  title: string
  description: string
  items: ChecklistItem[]
}

export const onboardingChecklist: ChecklistGroup[] = [
  {
    id: "day-one",
    title: "Day one",
    description: "Your buddy will help you get started.",
    items: [
      {
        id: "meet-buddy",
        title: "Meet your buddy",
        detail: "Your buddy is assigned by HR.",
      },
      {
        id: "gear",
        title: "Collect your designer starter pack",
        detail: "Laptop, accessories and the welcome kit.",
      },
      {
        id: "email",
        title: "Set up email",
        detail: "For the serious stuff (it’s been a while since we’ve seen a truly serious email).",
      },
      {
        id: "slack",
        title: "Set up Slack",
        detail: "Internal chats, sometimes clients, pinging teammates and all company updates.",
      },
    ],
  },
  {
    id: "get-connected",
    title: "Get connected",
    description: "Your buddy will loop you in. Nudge them if they forget.",
    items: [
      {
        id: "slack-channels",
        title: "Join #design-studio, #design-team-internal and #ux-update",
        detail: "That’s where cake-in-the-pantry announcements drop.",
      },
      { id: "whatsapp", title: "Get added to the WhatsApp group" },
      {
        id: "invites",
        title: "Receive Daily Stand-Up and Weekly Design Studio invites",
        detail: "Stand-up weekdays at 10:30 AM, studio meeting Wednesdays at 3:30 PM.",
      },
      {
        id: "say-hi",
        title: "Send your “Hi” on WhatsApp and Slack",
        detail: "Don’t try replying to every welcome individually — you’ll be stuck all day.",
      },
    ],
  },
  {
    id: "learn-the-ropes",
    title: "Learn the ropes",
    description: "Great design starts with asking the right person for the right file.",
    items: [
      {
        id: "read-process",
        title: "Read the UX Design Process",
        href: "/process",
      },
      {
        id: "read-handoff",
        title: "Skim the Design Handoff Guidelines",
        href: "/resources",
      },
      {
        id: "read-design-ops",
        title: "Explore The Design Ops Playbook",
        detail: "Questions about design flow or file organisation? Ask Padmasree.",
        href: "/resources",
      },
      {
        id: "meet-crew",
        title: "Meet the crew",
        detail: "Your buddy will introduce you. WFH folks are on the Team page.",
        href: "/team",
      },
      {
        id: "watch-session",
        title: "Watch one up-skilling session recording",
        href: "/sessions",
      },
    ],
  },
  {
    id: "first-standup",
    title: "Your first stand-up",
    description: "The classic new-member intro spotlight.",
    items: [
      {
        id: "prepare-intro",
        title: "Prepare a 1-minute intro for tomorrow’s stand-up",
        detail: "Who you are, what you design, one fun fact.",
      },
    ],
  },
]

export const onboardingItemIds = onboardingChecklist.flatMap((g) =>
  g.items.map((i) => i.id)
)

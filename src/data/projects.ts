/**
 * PLACEHOLDER studio projects shown in the team profile panel.
 * Names are sample content: replace with the real portfolio.
 */
export type StudioProject = {
  id: string
  name: string
  tagline: string
  client: string
  status: "Live" | "In design" | "In build" | "Discovery"
  since: string
  summary: string
  role: string
  highlights: string[]
  stack: string[]
  tint: string
}

export const studioProjects: StudioProject[] = [
  {
    id: "pencil",
    name: "Pencil",
    tagline: "Collaborative whiteboarding for product teams",
    client: "KeyValue product",
    status: "Live",
    since: "2023",
    summary:
      "A lightweight canvas where product, design and engineering sketch flows together, then turn them into tickets without leaving the board.",
    role: "Product design, interaction design and the brand system.",
    highlights: ["Multiplayer cursors and comments", "Sticky-to-ticket in one click", "Template library for workshops"],
    stack: ["Figma", "FigJam", "Jitter", "Maze"],
    tint: "#03aeee",
  },
  {
    id: "dextr",
    name: "Dextr",
    tagline: "Trading dashboard built for speed",
    client: "Fintech client",
    status: "In build",
    since: "2024",
    summary:
      "A dense, keyboard-first dashboard for active traders: watchlists, order tickets and risk views that stay calm under pressure.",
    role: "UX research, dashboard design and the component library.",
    highlights: ["Order ticket in two keystrokes", "Customisable panel layouts", "Dark and light themes tuned for long sessions"],
    stack: ["Figma", "Claude", "Notion"],
    tint: "#EC1A47",
  },
  {
    id: "ally",
    name: "Ally",
    tagline: "An AI assistant for everyday work",
    client: "SaaS client",
    status: "In design",
    since: "2025",
    summary:
      "A conversational assistant that drafts, summarises and automates the small tasks that fill a team’s day, with clear controls over what it can touch.",
    role: "Conversation design, UX writing and motion.",
    highlights: ["Transparent “why this answer” cards", "Permission prompts that are easy to read", "Delightful, quiet motion"],
    stack: ["Figma", "Spline", "After Effects", "ChatGPT"],
    tint: "#7c5cff",
  },
  {
    id: "lumen",
    name: "Lumen",
    tagline: "Patient app for remote care",
    client: "Healthtech client",
    status: "Live",
    since: "2022",
    summary: "Appointments, prescriptions and care plans in one calm app, designed with clinicians and patients over six rounds of testing.",
    role: "Visual design and accessibility.",
    highlights: ["WCAG AA across the app", "Large-text mode", "Plain-language care plans"],
    stack: ["Figma", "Stark", "Maze"],
    tint: "#14b8a6",
  },
  {
    id: "route",
    name: "Route",
    tagline: "Driver and dispatch dashboard",
    client: "Logistics client",
    status: "Discovery",
    since: "2025",
    summary: "Live maps, load boards and proof-of-delivery for drivers and dispatchers, designed to be used one-handed in a cab.",
    role: "Field research and mobile UX.",
    highlights: ["One-handed driver flows", "Offline-first proof of delivery", "Dispatcher timeline view"],
    stack: ["Figma", "FigJam", "Jira"],
    tint: "#f59e0b",
  },
  {
    id: "northstar",
    name: "Northstar",
    tagline: "The KeyValue design system",
    client: "Internal",
    status: "Live",
    since: "2021",
    summary: "Tokens, components and guidelines shared across every product the studio ships. Version 3 adds theming and a motion kit.",
    role: "Design ops and system governance.",
    highlights: ["400+ components", "Theming through tokens", "Documented motion presets"],
    stack: ["Figma", "Notion", "Jira"],
    tint: "#03aeee",
  },
]

export const projectById = Object.fromEntries(studioProjects.map((p) => [p.id, p])) as Record<string, StudioProject>

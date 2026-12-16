import type { Discipline, TeamMember } from "./team"

/**
 * PLACEHOLDER profile details for the team side panel.
 * Everything here is sample content: replace with real details per person
 * by adding an entry to `overrides`.
 */
export type Profile = {
  bio: string
  location: string
  joined: number
  tools: string[]
  workingOn: string[]
  email: string
  phone: string
  socials: { label: "LinkedIn" | "Dribbble" | "Behance" | "X"; href: string }[]
  funFacts: string[]
  chai: string
  slack: string
  focusHours: string
}

const toolsByDiscipline: Record<Discipline, string[]> = {
  product: ["Figma", "FigJam", "Claude", "Maze", "Notion"],
  visual: ["Figma", "Illustrator", "Photoshop", "Jitter", "ChatGPT"],
  graphic: ["Illustrator", "Photoshop", "InDesign", "Figma", "ChatGPT"],
  motion: ["After Effects", "Jitter", "Spline", "Premiere Pro", "Figma"],
  creative: ["After Effects", "Illustrator", "Figma", "Midjourney", "Claude"],
  "design-ops": ["Figma", "Notion", "Jira", "Claude"],
}

const bioByDiscipline: Record<Discipline, string> = {
  product:
    "Turns messy problems into flows people don’t have to think about. Happiest with a whiteboard, a research plan and a developer who asks good questions.",
  visual:
    "Obsessed with the last 10%: spacing, type and colour that make a screen feel finished. Will quietly fix your auto-layout while you’re at lunch.",
  graphic:
    "Makes the brand look good everywhere it shows up, from social tiles to event backdrops. Keeps a folder of fonts nobody else is allowed to touch.",
  motion:
    "Brings screens to life with motion that explains, not decorates. Thinks in easing curves and has opinions about 300ms.",
  creative:
    "Concepts, campaigns and the big idea in the room. Equal parts art director, animator and trip planner.",
  "design-ops":
    "Keeps files, libraries and handoffs in order so everyone else can move fast.",
}

const projectIds = ["pencil", "dextr", "ally", "lumen", "route", "northstar"]

const facts = [
  "Has a playlist for every type of design task",
  "Can name any font from across the room",
  "Plants outnumber people on their desk",
  "Undefeated at office carrom",
  "Sketches every idea on paper first",
  "Knows the best biryani spot in every city we’ve visited",
  "Has watched every Pixar short, twice",
  "Runs a tiny design meme page",
  "Learning to play the ukulele, slowly",
  "Never misses a Friday turf game",
]

const chaiOrders = [
  "Strong chai, less sugar",
  "Black coffee, no debate",
  "Sulaimani after lunch",
  "Ginger chai, extra hot",
  "Cold coffee all year",
  "Green tea (and judging the rest of us)",
]

function handle(m: TeamMember) {
  return m.nickname.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "")
}

function hash(s: string) {
  let h = 0
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return h
}

function pick<T>(list: T[], seed: number, n: number) {
  const out: T[] = []
  for (let i = 0; out.length < Math.min(n, list.length); i++) {
    const item = list[(seed + i * 7) % list.length]!
    if (!out.includes(item)) out.push(item)
  }
  return out
}

const overrides: Partial<Record<string, Partial<Profile>>> = {}

export function profileFor(m: TeamMember): Profile {
  const h = hash(m.id)
  const senior = /sr\.|senior/i.test(m.role)
  const associate = /associate/i.test(m.role)
  return {
    bio: bioByDiscipline[m.discipline],
    location: h % 4 === 0 ? "Trivandrum office" : "Kochi office",
    joined: senior ? 2019 + (h % 3) : associate ? 2024 + (h % 2) : 2021 + (h % 3),
    tools: toolsByDiscipline[m.discipline],
    workingOn: pick(projectIds, h, 2 + (h % 2)),
    email: `${handle(m)}@keyvalue.systems`,
    phone: `+91 98${String(46000000 + (h % 1000000)).padStart(8, "0").replace(/(\d{4})(\d{4})/, "$1 $2")}`,
    socials: [
      { label: "LinkedIn", href: `https://www.linkedin.com/in/${handle(m)}` },
      { label: "Dribbble", href: `https://dribbble.com/${handle(m)}` },
      ...(m.discipline === "graphic" || m.discipline === "creative"
        ? [{ label: "Behance" as const, href: `https://www.behance.net/${handle(m)}` }]
        : [{ label: "X" as const, href: `https://x.com/${handle(m)}` }]),
    ],
    funFacts: pick(facts, h >>> 3, 2),
    chai: chaiOrders[h % chaiOrders.length]!,
    slack: `@${m.nickname.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "")}`,
    focusHours: h % 2 ? "Deep work 10:00–13:00" : "Deep work 14:00–17:00",
    ...overrides[m.id],
  }
}

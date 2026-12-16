export type Discipline =
  | "product"
  | "visual"
  | "graphic"
  | "motion"
  | "creative"
  | "design-ops"

export const disciplines: Record<
  Discipline,
  { label: string; short: string; description: string }
> = {
  product: {
    label: "Product Design",
    short: "Product",
    description: "UX research, flows, wireframes, UI and handoff",
  },
  visual: {
    label: "Visual Design",
    short: "Visual",
    description: "Visual language, UI craft, colour and type",
  },
  graphic: {
    label: "Graphic Design",
    short: "Graphic",
    description: "Brand, marketing and campaign graphics",
  },
  motion: {
    label: "Motion Design",
    short: "Motion",
    description: "Animation, motion graphics and video",
  },
  creative: {
    label: "Creative",
    short: "Creative",
    description: "Creative direction, concepts and campaigns",
  },
  "design-ops": {
    label: "Design Ops",
    short: "Design Ops",
    description: "Design flow, file organisation and process",
  },
}

export type Superpower = {
  /** What to ask them about */
  topic: string
  /** Optional colour commentary, straight from the onboarding doc */
  note?: string
  /** "work" for craft expertise, "life" for the fun stuff */
  kind: "work" | "life"
}

export type TeamMember = {
  id: string
  name: string
  /** What the studio actually calls them */
  nickname: string
  role: string
  discipline: Discipline
  photo?: string
  superpowers: Superpower[]
  /** Set for people who are official go-to contacts for a domain */
  contactFor?: string[]
}

export const team: TeamMember[] = [
  {
    id: "nandu-ku",
    name: "Nandu K U",
    nickname: "Nandu K U",
    role: "Sr. Product Designer",
    discipline: "product",
    photo: "/team/nandu-ku.jpg",
    superpowers: [],
  },
  {
    id: "girish-s",
    name: "Girish S",
    nickname: "Giri",
    role: "Senior Creative Designer",
    discipline: "creative",
    photo: "/team/girish-s.jpg",
    superpowers: [
      { topic: "Creativity at max", kind: "work" },
      { topic: "Animation & motion graphics", kind: "work" },
      {
        topic: "Trips & team lunches",
        note: "“Next month trip poyaalo guys, available aano?”",
        kind: "life",
      },
    ],
    contactFor: ["Animation / Motion Graphics"],
  },
  {
    id: "ashwin-suresh",
    name: "Ashwin Suresh",
    nickname: "Ashwin",
    role: "Product Designer",
    discipline: "product",
    photo: "/team/ashwin-suresh.jpg",
    superpowers: [
      { topic: "UX brilliance", kind: "work" },
      {
        topic: "Music vibes",
        note: "They don’t just set the vibe — they are the vibe.",
        kind: "life",
      },
    ],
  },
  {
    id: "mohammed-shamil",
    name: "Mohammed Shamil",
    nickname: "Shamil",
    role: "Product Designer",
    discipline: "product",
    photo: "/team/mohammed-shamil.jpg",
    superpowers: [{ topic: "Chrome DevTools for designers", kind: "work" }],
  },
  {
    id: "nithin-m-warrier",
    name: "Nithin M Warrier",
    nickname: "Nithin",
    role: "Visual Designer",
    discipline: "visual",
    photo: "/team/nithin-m-warrier.jpg",
    superpowers: [
      {
        topic: "Colour or font confusion",
        note: "Need the perfect blue? They’ll find it faster than you can open the colour picker.",
        kind: "work",
      },
      { topic: "Figma advanced prototyping", kind: "work" },
    ],
    contactFor: ["Visual Design"],
  },
  {
    id: "atly-k-joseph",
    name: "Atly K Joseph",
    nickname: "Atly",
    role: "Visual Designer",
    discipline: "visual",
    photo: "/team/atly-k-joseph.jpg",
    superpowers: [
      { topic: "Visual design", kind: "work" },
      { topic: "Jitter & UI motion", kind: "work" },
    ],
    contactFor: ["Visual Design"],
  },
  {
    id: "yadhukrishnan",
    name: "Yadhukrishnan",
    nickname: "Senior Yadhu",
    role: "Visual Designer",
    discipline: "visual",
    photo: "/team/yadhukrishnan.jpg",
    superpowers: [{ topic: "Human-centred AI design", kind: "work" }],
  },
  {
    id: "reshma-p",
    name: "Reshma P",
    nickname: "Reshma",
    role: "Creative Designer",
    discipline: "creative",
    photo: "/team/reshma-p.jpg",
    superpowers: [],
  },
  {
    id: "karthik-pm",
    name: "Karthik P M",
    nickname: "Karthik",
    role: "Graphic Designer",
    discipline: "graphic",
    photo: "/team/karthik-pm.jpg",
    superpowers: [],
  },
  {
    id: "nandu-byju",
    name: "Nandu Byju",
    nickname: "Nandu",
    role: "Graphic Designer",
    discipline: "graphic",
    photo: "/team/nandu-byju.jpg",
    superpowers: [],
  },
  {
    id: "sidharth-prem",
    name: "Sidharth Prem",
    nickname: "Sidharth",
    role: "Associate Product Designer",
    discipline: "product",
    photo: "/team/sidharth-prem.jpg",
    superpowers: [],
  },
  {
    id: "advaith-ma",
    name: "Advaith M A",
    nickname: "Advaith",
    role: "Associate Product Designer",
    discipline: "product",
    photo: "/team/advaith-ma.jpg",
    superpowers: [
      { topic: "AI for everyday design", kind: "work" },
      {
        topic: "Kasaragod slang",
        note: "Language lessons included. UX energy bonus.",
        kind: "life",
      },
    ],
  },
  {
    id: "nithara-susan-jacob",
    name: "Nithara Susan Jacob",
    nickname: "Nithara",
    role: "Associate Product Designer",
    discipline: "product",
    photo: "/team/nithara-susan-jacob.jpg",
    superpowers: [
      { topic: "Narrative-driven UX", kind: "work" },
      { topic: "Fashion & health", kind: "life" },
    ],
  },
  {
    id: "abhina-a",
    name: "Abhina A",
    nickname: "Abhi",
    role: "Associate Product Designer",
    discipline: "product",
    photo: "/team/abhina-a.jpg",
    superpowers: [
      {
        topic: "The KeyValue encyclopedia",
        note: "Knows everything. Don’t ask how. Don’t question it.",
        kind: "work",
      },
      { topic: "AR / VR design", kind: "work" },
    ],
  },
  {
    id: "diya-lekshmi-b",
    name: "Diya Lekshmi B",
    nickname: "Diya",
    role: "Associate Product Designer",
    discipline: "product",
    photo: "/team/diya-lekshmi-b.jpg",
    superpowers: [
      { topic: "Accessibility", kind: "work" },
      {
        topic: "Fashion & health",
        note: "Ask about outfits. Stay for the style advice… and maybe a little chai-side gossip.",
        kind: "life",
      },
    ],
  },
  {
    id: "jaikrishna-tj",
    name: "Jaikrishna T J",
    nickname: "Jai",
    role: "Associate Visual Designer",
    discipline: "visual",
    photo: "/team/jaikrishna-tj.jpg",
    superpowers: [{ topic: "AR / VR design", kind: "work" }],
  },
  {
    id: "yedhu-krishnan-pg",
    name: "Yedhu Krishnan P G",
    nickname: "Junior Yedhu",
    role: "Associate Visual Designer",
    discipline: "visual",
    photo: "/team/yedhu-krishnan-pg.jpg",
    superpowers: [
      { topic: "AI magic", note: "Master of AI tools.", kind: "work" },
      { topic: "Spline & 3D", kind: "work" },
    ],
  },
  {
    id: "george-paul",
    name: "George Paul",
    nickname: "George",
    role: "Associate Graphic Designer",
    discipline: "graphic",
    photo: "/team/george-paul.jpg",
    superpowers: [{ topic: "The power of restraint", kind: "work" }],
  },
  {
    id: "athul-mohan",
    name: "Athul Mohan",
    nickname: "Athul",
    role: "Associate Motion Graphic Designer",
    discipline: "motion",
    photo: "/team/athul-mohan.jpg",
    superpowers: [{ topic: "Principles of animation", kind: "work" }],
  },
]

export const teamById = Object.fromEntries(team.map((m) => [m.id, m])) as Record<
  string,
  TeamMember
>

export function getMember(id: string): TeamMember | undefined {
  return teamById[id]
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("")
}

/** The "Right Person to Approach" map from the onboarding doc. */
export const goToPeople: {
  topic: string
  people: string[]
  note?: string
  kind: "work" | "life"
}[] = [
  {
    topic: "KeyValue encyclopedia",
    people: ["abhina-a"],
    note: "Knows everything. Don’t ask how. Don’t question it.",
    kind: "work",
  },
  {
    topic: "AI magic",
    people: ["yedhu-krishnan-pg"],
    note: "Master of AI tools.",
    kind: "work",
  },
  { topic: "UX brilliance", people: ["ashwin-suresh"], kind: "work" },
  { topic: "Creativity at max", people: ["girish-s"], kind: "work" },
  {
    topic: "Colour or font confusion",
    people: ["nithin-m-warrier"],
    note: "Need the perfect blue? Faster than you can open the colour picker.",
    kind: "work",
  },

  {
    topic: "Visual design",
    people: ["nithin-m-warrier", "atly-k-joseph"],
    note: "Where things live, how to request assets.",
    kind: "work",
  },
  {
    topic: "Animation & motion graphics",
    people: ["girish-s"],
    note: "Surviving the “urgent creative request” life.",
    kind: "work",
  },
  {
    topic: "Fashion & health",
    people: ["nithara-susan-jacob", "diya-lekshmi-b"],
    note: "Stay for the style advice… and a little chai-side gossip.",
    kind: "life",
  },
  {
    topic: "Kasaragod slang",
    people: ["advaith-ma"],
    note: "Language lessons included. UX energy bonus.",
    kind: "life",
  },
  {
    topic: "Music vibes",
    people: ["ashwin-suresh"],
    note: "They are the vibe.",
    kind: "life",
  },
]

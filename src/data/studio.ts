export const studio = {
  name: "KV Design Studio",
  tagline: "Designs like Picasso, collaborates like the Avengers, drinks tea like true connoisseurs.",
  greeting:
    "We’re KeyValue’s central design team: product, visual, brand and motion designers working with every product team to ship experiences that feel simple and look sharp.",
  mission:
    "Our primary objective is to address end-user challenges through a comprehensive Design Thinking methodology.",
  approach:
    "Our approach encompasses understanding user needs, identifying critical pain points, developing innovative solutions through collaborative ideation, creating detailed mockups and prototypes, partnering with development teams for seamless implementation, and continuously refining our solutions based on user feedback and performance metrics.",
  about:
    "We serve as KeyValue’s central design hub, partnering with teams across the organisation to deliver scalable design solutions that maintain consistency, drive innovation, and support strategic business goals.",
  priorities: [
    "Consult with clients to understand business objectives and user requirements.",
    "Communicate clearly and effectively across teams and product managers.",
    "Develop innovative, user-centred design solutions.",
    "Support development teams through seamless collaboration and detailed specifications.",
    "Continuously refine solutions through iterative feedback and testing.",
    "Stay current with industry trends and emerging design methodologies.",
  ],
  teamBlurb:
    "A dynamic team of passionate designers with highly energetic creative spirits, constantly working towards adding exceptional value to products and user experiences.",
  closing:
    "The KeyValue UX team is committed to driving innovation through thoughtful design, collaborative partnerships, and user-centred solutions. By combining our design expertise with cross-functional collaboration and continuous learning, we deliver impactful experiences that create lasting value for both our clients and their users.",
}

export type Meeting = {
  id: string
  title: string
  /** 0 = Sunday … 6 = Saturday */
  days: number[]
  hour: number
  minute: number
  durationMinutes: number
  label: string
  agenda: string[]
}

export const meetings: Meeting[] = [
  {
    id: "standup",
    title: "Daily Stand-Up",
    days: [1, 2, 3, 4, 5],
    hour: 10,
    minute: 30,
    durationMinutes: 15,
    label: "Weekdays · 10:30 AM",
    agenda: [
      "What you did yesterday",
      "What you’ll do today",
      "Any help or blockers (like software crashing, which we all understand deeply)",
    ],
  },
  {
    id: "weekly",
    title: "Weekly Design Studio Meeting",
    days: [3],
    hour: 15,
    minute: 30,
    durationMinutes: 60,
    label: "Wednesdays · 3:30 PM",
    agenda: [
      "Learning sessions",
      "Design tips & tricks",
      "Tech & AI updates",
      "Fun session / casual chat (usually ends in laughter or chai)",
    ],
  },
]

export const slackChannels = [
  {
    name: "design-studio",
    purpose: "Leave updates, WFH alerts, team announcements",
  },
  {
    name: "design-team-internal",
    purpose: "Cool stuff, memes, inspiration drops",
  },
  {
    name: "ux-update",
    purpose: "Daily UX work updates (where we prove we actually work)",
  },
]

export const culture: {
  id: string
  title: string
  body: string
  quote?: string
  quoteBy?: string
}[] = [
  {
    id: "workations",
    title: "Workations",
    body: "Part brainstorming, part team bonding, and part “let’s just enjoy this view.” From beachside design discussions to hilltop chai breaks — we’ve done it all.",
  },
  {
    id: "trips",
    title: "Trips",
    body: "Every now and then, Giri drops the magical line. That’s your cue to pack your bags.",
    quote: "Next month trip poyaalo guys, available aano?",
    quoteBy: "girish-s",
  },
  {
    id: "sports",
    title: "Football & Cricket",
    body: "Because we need goals both on screens and on the field. Some of us play like pros. Some of us… just run. Either way, it’s all about the fun (and occasional bragging rights).",
  },
  {
    id: "lunch",
    title: "Team Lunch",
    body: "When deadlines take a pause and food takes priority. Until Giri says the words… keep your calendar open and your appetite ready.",
    quote: "Next Tuesday ellaarum available aano for team lunch?",
    quoteBy: "girish-s",
  },
]

export const services = [
  { id: "product", title: "Product design", body: "Research, flows, wireframes and UI for web and mobile products." },
  { id: "systems", title: "Design systems", body: "Tokens, components and docs that keep big products consistent." },
  { id: "visual", title: "Visual & UI craft", body: "Type, colour and detail that make an interface feel finished." },
  { id: "brand", title: "Brand & graphics", body: "Campaigns, social, events and everything the brand touches." },
  { id: "motion", title: "Motion & 3D", body: "Micro-interactions, product videos and 3D in Spline." },
  { id: "research", title: "Research & testing", body: "Interviews, usability tests and the numbers after launch." },
]

export const approachSteps = [
  { title: "Understand", body: "Users, context and business goals." },
  { title: "Find the pain", body: "Name the critical problems worth solving." },
  { title: "Ideate together", body: "Explore options with the whole squad." },
  { title: "Prototype", body: "Mock-ups and prototypes people can try." },
  { title: "Ship with dev", body: "Partner closely through implementation." },
  { title: "Refine", body: "Learn from feedback and metrics, then iterate." },
]

/** PLACEHOLDER milestones: replace with the studio's real history. */
export const milestones = [
  { year: "2018", title: "First designers join KeyValue", body: "A tiny team embedded in client squads." },
  { year: "2021", title: "The Design Studio forms", body: "Product, visual and graphic design under one roof." },
  { year: "2023", title: "Shared design system", body: "One component library across client work." },
  { year: "2025", title: "Up-skilling sessions begin", body: "Every Wednesday, someone teaches the room." },
  { year: "2026", title: "The studio portal", body: "Everything we used to keep in Confluence, in one place." },
]

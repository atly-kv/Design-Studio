export type DocLink = {
  title: string
  description: string
  href: string
  /** Internal portal route that mirrors this doc, if any */
  internal?: string
  status?: "draft"
}

const CONFLUENCE = "https://keyvalue.atlassian.net/wiki/spaces/TECH/pages"

/** Product design documentation (kickoff to developer handoff) */
export const productDesignDocs: DocLink[] = [
  {
    title: "UX Design Process",
    description: "Ideate, Create, Validate — how we go from kickoff to handoff.",
    href: `${CONFLUENCE}/11436268`,
    internal: "/process",
  },
  {
    title: "Design Handoff Guidelines",
    description: "What a developer-ready file looks like.",
    href: `${CONFLUENCE}/11338168`,
    internal: "/docs/handoff",
  },
  {
    title: "UX Review Framework",
    description: "How we critique and sign off design work.",
    href: `${CONFLUENCE}/1080033296`,
    internal: "/docs/ux-review",
  },
  {
    title: "UI References and Inspirations",
    description: "Curated references to kick-start exploration.",
    href: `${CONFLUENCE}/358809601`,
    internal: "/docs/ui-references",
  },
  {
    title: "The Design Ops Playbook",
    description: "Design file organisation. We take it seriously (well… most days).",
    href: "https://keyvalue.atlassian.net/wiki/pages/resumedraft.action?draftId=1530265637&draftShareId=dfaa6caf-0e9f-44e4-a7aa-03a6ca9c6acb",
    internal: "/docs/design-ops",
    status: "draft",
  },
]

export type ToolCategory =
  | "Design"
  | "Motion & 3D"
  | "AI"
  | "Accessibility"
  | "Browser extensions"

export type Tool = {
  name: string
  description: string
  href: string
  category: ToolCategory
  /** Session id where the tool was covered */
  session?: string
}

export const tools: Tool[] = [
  {
    name: "Figma",
    description: "Where every master file lives. Prototyping, Dev Mode and MCP.",
    href: "https://www.figma.com/",
    category: "Design",
    session: "figma-advanced-prototyping",
  },
  {
    name: "Figma MCP server",
    description: "Bring Figma context into Cursor and other AI coding tools.",
    href: "https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server",
    category: "AI",
    session: "figma-mcp-cursor",
  },
  {
    name: "Claude",
    description: "Research, prototypes as artifacts, decks and design skills.",
    href: "https://claude.ai",
    category: "AI",
  },
  {
    name: "ChatGPT",
    description: "Deep research, image generation, canvas and custom GPTs.",
    href: "https://chatgpt.com",
    category: "AI",
  },
  {
    name: "Floot",
    description: "AI app builder used for rapid concept exploration.",
    href: "https://floot.com/dashboard",
    category: "AI",
    session: "ai-ideation",
  },
  {
    name: "Jitter",
    description: "Fast, browser-based motion design for UI and social.",
    href: "https://jitter.video/files/",
    category: "Motion & 3D",
    session: "jitter-basics",
  },
  {
    name: "Spline",
    description: "Free 3D design tool in your browser.",
    href: "https://spline.design/",
    category: "Motion & 3D",
    session: "spline-basics",
  },
  {
    name: "Stark",
    description: "Integrated accessibility tools for design and dev teams.",
    href: "https://www.getstark.co/",
    category: "Accessibility",
    session: "accessibility-awareness",
  },
  {
    name: "axe DevTools",
    description: "Web accessibility testing in Chrome.",
    href: "https://chromewebstore.google.com/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd",
    category: "Accessibility",
    session: "accessibility-awareness",
  },
  {
    name: "Silktide Accessibility Checker",
    description: "Quick accessibility checks on any page.",
    href: "https://chromewebstore.google.com/detail/silktide-accessibility-ch/mpobacholfblmnpnfbiomjkecoojakah",
    category: "Accessibility",
    session: "chrome-devtools",
  },
  {
    name: "CSS Peeper",
    description: "Download assets and inspect styles from any webpage.",
    href: "https://chromewebstore.google.com/detail/css-peeper/mbnbehikldjhnfehhnaidhjhoofhpehk",
    category: "Browser extensions",
    session: "chrome-devtools",
  },
  {
    name: "Wappalyzer",
    description: "Find the tech stack behind any platform.",
    href: "https://chromewebstore.google.com/detail/wappalyzer-technology-pro/gppongmhjkpfnbhagpmjfkannfbllamg?hl=en",
    category: "Browser extensions",
    session: "chrome-devtools",
  },
  {
    name: "VisBug",
    description: "Multiple design dev-tools in one: nudge, inspect, measure.",
    href: "https://chromewebstore.google.com/detail/visbug/cdockenadnadldjbbgcallicgledbeoc",
    category: "Browser extensions",
    session: "chrome-devtools",
  },
  {
    name: "Designer Tools",
    description: "Rulers and guides on top of any page.",
    href: "https://chromewebstore.google.com/detail/designer-tools/jiiidpmjdakhbgkbdchmhmnfbdebfnhp?hl=en",
    category: "Browser extensions",
    session: "chrome-devtools",
  },
]

export const toolCategories: ToolCategory[] = [
  "Design",
  "AI",
  "Motion & 3D",
  "Accessibility",
  "Browser extensions",
]

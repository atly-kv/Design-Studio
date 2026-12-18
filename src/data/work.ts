import { studioProjects } from "./projects"

/**
 * PLACEHOLDER project detail for the Work pages.
 * Teams, contacts, reviewers and file links are sample content built on the
 * sample projects in `projects.ts`. Replace with real data (or feed it from
 * the daily Slack updates) before relying on it.
 */
export type WorkKind = "client" | "internal" | "tool"

export const workKinds: Record<WorkKind, string> = {
  client: "Client work",
  internal: "Internal products",
  tool: "Internal tools",
}

export type FileStatus = "Draft" | "In review" | "Final"

/** One row of the file index: what exists, where it lives, who last touched it. */
export type IndexedFile = {
  piece: string
  tool: string
  where: string
  href?: string
  owner: string
  updated: string
  status: FileStatus
}

export type ProjectWork = {
  id: string
  kind: WorkKind
  team: string[]
  poc: { name: string; role: string }
  reviewer: string
  workflow: "Product" | "Visual" | "Graphic" | "Motion"
  history: { when: string; note: string }[]
  files: IndexedFile[]
}

const detail: ProjectWork[] = [
  {
    id: "pencil",
    kind: "internal",
    team: ["atly-k-joseph", "reshma-p", "karthik-pm"],
    poc: { name: "Product owner, Pencil", role: "KeyValue product" },
    reviewer: "mohammed-shamil",
    workflow: "Product",
    history: [
      { when: "2023", note: "Started as a workshop whiteboard. Chose a canvas over a document model." },
      { when: "2024", note: "Added sticky-to-ticket after research showed notes were retyped by hand." },
    ],
    files: [
      { piece: "Product flows", tool: "Claude artifacts", where: "Shared project folder", owner: "reshma-p", updated: "2026-11-28", status: "Final" },
      { piece: "Brand system", tool: "Figma", where: "Pencil / Brand", owner: "atly-k-joseph", updated: "2026-12-02", status: "Final" },
      { piece: "Workshop templates", tool: "Figma", where: "Pencil / Templates", owner: "karthik-pm", updated: "2026-12-09", status: "In review" },
    ],
  },
  {
    id: "dextr",
    kind: "client",
    team: ["nithin-m-warrier", "sidharth-prem", "advaith-ma"],
    poc: { name: "Client product lead", role: "Fintech client" },
    reviewer: "mohammed-shamil",
    workflow: "Product",
    history: [
      { when: "2024", note: "Keyboard-first order ticket won over a modal after trader interviews." },
      { when: "2025", note: "Dark and light themes tuned for long sessions." },
    ],
    files: [
      { piece: "Dashboard screens", tool: "Figma", where: "Dextr / Dashboard", owner: "nithin-m-warrier", updated: "2026-12-11", status: "In review" },
      { piece: "Component library", tool: "Figma", where: "Dextr / Library", owner: "sidharth-prem", updated: "2026-12-04", status: "Final" },
      { piece: "Handoff spec", tool: "Notion", where: "Dextr / Handoff", owner: "advaith-ma", updated: "2026-12-10", status: "Draft" },
    ],
  },
  {
    id: "ally",
    kind: "client",
    team: ["nandu-byju", "diya-lekshmi-b", "jaikrishna-tj"],
    poc: { name: "Client design manager", role: "SaaS client" },
    reviewer: "girish-s",
    workflow: "Product",
    history: [{ when: "2025", note: "Permission prompts rewritten in plain language after the first usability round." }],
    files: [
      { piece: "Conversation flows", tool: "Claude Code", where: "Ally / Flows", owner: "nandu-byju", updated: "2026-12-12", status: "Draft" },
      { piece: "Motion kit", tool: "After Effects", where: "Studio drive / Ally / Motion", owner: "jaikrishna-tj", updated: "2026-12-05", status: "In review" },
    ],
  },
  {
    id: "lumen",
    kind: "client",
    team: ["abhina-a", "george-paul"],
    poc: { name: "Client clinical lead", role: "Healthtech client" },
    reviewer: "girish-s",
    workflow: "Visual",
    history: [{ when: "2022", note: "Six rounds of testing with clinicians and patients settled the large-text mode." }],
    files: [
      { piece: "Visual language", tool: "Figma", where: "Lumen / Visual", owner: "abhina-a", updated: "2026-10-20", status: "Final" },
      { piece: "Accessibility audit", tool: "Stark", where: "Lumen / A11y", owner: "george-paul", updated: "2026-10-27", status: "Final" },
    ],
  },
  {
    id: "route",
    kind: "client",
    team: ["yadhukrishnan", "athul-mohan"],
    poc: { name: "Client operations lead", role: "Logistics client" },
    reviewer: "mohammed-shamil",
    workflow: "Product",
    history: [{ when: "2025", note: "Field research with drivers set the one-handed requirement." }],
    files: [
      { piece: "Research notes", tool: "FigJam", where: "Route / Research", owner: "yadhukrishnan", updated: "2026-12-08", status: "Draft" },
    ],
  },
  {
    id: "northstar",
    kind: "tool",
    team: ["ashwin-suresh", "yedhu-krishnan-pg", "nandu-ku"],
    poc: { name: "Design ops", role: "Internal" },
    reviewer: "ashwin-suresh",
    workflow: "Product",
    history: [
      { when: "2021", note: "Tokens and the first 80 components." },
      { when: "2026", note: "Version 3: theming through tokens and a motion kit." },
    ],
    files: [
      { piece: "Token set", tool: "Figma", where: "Northstar / Foundations", owner: "ashwin-suresh", updated: "2026-12-01", status: "Final" },
      { piece: "Guidelines", tool: "Notion", where: "Northstar / Docs", owner: "yedhu-krishnan-pg", updated: "2026-11-30", status: "Final" },
    ],
  },
]

export const projectWork = Object.fromEntries(detail.map((d) => [d.id, d])) as Record<string, ProjectWork>

export const workProjects = studioProjects.map((p) => ({ ...p, ...projectWork[p.id]! }))
export const getWorkProject = (id: string) => workProjects.find((p) => p.id === id)

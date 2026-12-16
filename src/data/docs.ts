/**
 * In-portal versions of the product design docs that used to live on Confluence.
 *
 * NOTE: this text is a working draft written from the studio's own material.
 * Paste the final wording from Confluence into the `sections` below.
 */
export type DocBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; body: string }[] }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; head: string[]; rows: string[][] }

export type DocSection = { id: string; heading: string; blocks: DocBlock[] }

export type StudioDoc = {
  slug: string
  title: string
  description: string
  status?: "draft"
  updated: string
  owner: string
  readMinutes: number
  sections: DocSection[]
}

export const studioDocs: StudioDoc[] = [
  {
    slug: "handoff",
    title: "Design Handoff Guidelines",
    description: "What a developer-ready file looks like.",
    updated: "Dec 2026",
    owner: "Product design",
    readMinutes: 4,
    sections: [
      {
        id: "goal",
        heading: "The goal",
        blocks: [
          { type: "p", text: "A handoff is done when a developer can build the screen without asking you a question. Every file we hand over should answer: what is it, how does it behave, and what are all the states?" },
        ],
      },
      {
        id: "file",
        heading: "Set up the file",
        blocks: [
          { type: "list", items: [
            "Pages in this order: Cover, Flows, Screens, Components, Archive.",
            "Name frames with the flow and step, for example “Onboarding / 02 Verify phone”.",
            "Mark finished frames with the Ready for dev status in Dev Mode.",
            "Move anything old to Archive. Never leave unused frames beside live ones.",
          ] },
        ],
      },
      {
        id: "build",
        heading: "Build it right",
        blocks: [
          { type: "list", items: [
            "Use library components and variables only. No detached instances, no hard-coded hex values.",
            "Use auto-layout so spacing and resizing are obvious.",
            "Show the responsive behaviour for key screens, at least mobile and desktop.",
            "Design all states: empty, loading, error, success, disabled and long text.",
          ] },
        ],
      },
      {
        id: "annotate",
        heading: "Annotate behaviour",
        blocks: [
          { type: "p", text: "Pictures do not explain behaviour. Add short notes on the frame for anything that is not obvious." },
          { type: "table", head: ["Add a note for", "Example"], rows: [
            ["Interactions", "Tap opens a bottom sheet, swipe down dismisses"],
            ["Motion", "Card expands, 250ms ease-out"],
            ["Validation", "Email checked on blur, error appears under the field"],
            ["Data", "Show the first 20 rows, load more on scroll"],
          ] },
        ],
      },
      {
        id: "check",
        heading: "Before you share",
        blocks: [
          { type: "callout", title: "The five-minute check", text: "Run Stark for contrast, spell-check the copy, step through the prototype once, and ask a teammate for a desk check." },
          { type: "list", items: [
            "Link the file in the ticket and tag the developer.",
            "Walk the developer through it in a short call for anything complex.",
            "Stay available for questions during the first build week.",
          ] },
        ],
      },
    ],
  },
  {
    slug: "ux-review",
    title: "UX Review Framework",
    description: "How we critique and sign off design work.",
    updated: "Dec 2026",
    owner: "Design studio",
    readMinutes: 5,
    sections: [
      {
        id: "why",
        heading: "Why we review",
        blocks: [
          { type: "p", text: "Reviews catch problems while they are cheap to fix and spread good taste across the team. They are about the work, never the person." },
        ],
      },
      {
        id: "levels",
        heading: "Three levels of review",
        blocks: [
          { type: "steps", items: [
            { title: "Desk check", body: "Ten minutes with one teammate, any time. A gut check on direction and obvious misses." },
            { title: "Studio critique", body: "The Wednesday studio meeting. The whole team pressure-tests flows, hierarchy and visual craft." },
            { title: "Stakeholder review", body: "End of Create and Validate. PM, tech lead and client check business fit and feasibility, then sign off." },
          ] },
        ],
      },
      {
        id: "questions",
        heading: "What reviewers look at",
        blocks: [
          { type: "table", head: ["Area", "Questions to ask"], rows: [
            ["Problem fit", "Does this solve the problem we defined? For whom?"],
            ["Flow", "Is the path clear? What happens when something goes wrong?"],
            ["Hierarchy", "Is the most important thing the most visible?"],
            ["Consistency", "Does it use the system, and is every deviation intentional?"],
            ["Accessibility", "Contrast, focus order, touch targets, readable type."],
            ["Content", "Is the copy clear, short and in our voice?"],
          ] },
        ],
      },
      {
        id: "give",
        heading: "Giving and getting feedback",
        blocks: [
          { type: "list", items: [
            "Presenters: state the goal, the constraints and the feedback you want. Skip the tour.",
            "Reviewers: describe what you see and the effect it has, then suggest. “The CTA is easy to miss” beats “make it bigger”.",
            "Write feedback as comments in the file so nothing is lost after the call.",
            "Presenters decide what to act on and say why when they don’t.",
          ] },
          { type: "callout", title: "Sign-off", text: "Work is signed off when the reviewer’s blocking comments are resolved and the PM confirms in the ticket." },
        ],
      },
    ],
  },
  {
    slug: "ui-references",
    title: "UI References and Inspirations",
    description: "Curated references to kick-start exploration.",
    updated: "Dec 2026",
    owner: "Visual design",
    readMinutes: 3,
    sections: [
      {
        id: "how",
        heading: "How to use references",
        blocks: [
          { type: "p", text: "References start a conversation. Collect a handful, say what you like about each, then design your own answer. Never copy a screen." },
        ],
      },
      {
        id: "sources",
        heading: "Where we look",
        blocks: [
          { type: "table", head: ["Source", "Good for"], rows: [
            ["Mobbin", "Real app flows and patterns, searchable by screen type"],
            ["Page Flows", "Full journeys, such as onboarding and checkout"],
            ["Dribbble and Behance", "Visual direction and illustration"],
            ["Awwwards", "Motion and bold web layouts"],
            ["Refero", "Web and app screens with notes"],
          ] },
        ],
      },
      {
        id: "board",
        heading: "Build a reference board",
        blocks: [
          { type: "steps", items: [
            { title: "Collect", body: "Save 10 to 15 screens in FigJam or Figma. Quantity first." },
            { title: "Group", body: "Cluster by pattern: navigation, empty states, forms, data tables." },
            { title: "Annotate", body: "One line per screen on what works and what doesn’t." },
            { title: "Share", body: "Post the board in #design-team-internal before the first critique." },
          ] },
        ],
      },
    ],
  },
  {
    slug: "design-ops",
    title: "The Design Ops Playbook",
    description: "Design file organisation. We take it seriously (well… most days).",
    status: "draft",
    updated: "Dec 2026",
    owner: "Design ops",
    readMinutes: 4,
    sections: [
      {
        id: "principles",
        heading: "File organisation",
        blocks: [
          { type: "p", text: "One project, one Figma project folder, one master file per product area. If you can’t find a file in under 30 seconds, we have a problem." },
          { type: "list", items: [
            "Folder names: Client / Product / Area.",
            "File names: Area, version in brackets only when a branch is needed.",
            "Libraries are published only by library owners.",
          ] },
        ],
      },
      {
        id: "naming",
        heading: "Naming",
        blocks: [
          { type: "table", head: ["Thing", "Pattern", "Example"], rows: [
            ["Frame", "Flow / Step Name", "Checkout / 03 Payment"],
            ["Component", "Group / Name / Variant", "Button / Primary / Large"],
            ["Variable", "category.role.state", "color.text.muted"],
          ] },
        ],
      },
      {
        id: "libraries",
        heading: "Libraries and versions",
        blocks: [
          { type: "list", items: [
            "Branch before big changes, merge after review.",
            "Write a one-line changelog when you publish.",
            "Archive instead of deleting. We can always bring it back.",
          ] },
        ],
      },
    ],
  },
]

export function getDoc(slug: string) {
  return studioDocs.find((d) => d.slug === slug)
}

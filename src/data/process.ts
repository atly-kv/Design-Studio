import type { PromptCategoryId } from "./prompts"

export type ProcessStep = { title: string; description: string }

export type ProcessPhase = {
  id: "ideate" | "create" | "validate"
  title: string
  summary: string
  steps: ProcessStep[]
  promptCategories: PromptCategoryId[]
}

export const uxDefinition = {
  ux: [
    "User Experience (UX) design focuses on the interaction between users and products, encompassing both tangible physical products and digital platforms such as websites and applications.",
    "UX design aims to fulfil user needs by creating intuitive, accessible products that deliver positive experiences and meaningful value throughout the user journey.",
  ],
  usability:
    "Usability refers to the ease of use and efficiency of an object or interface. While user experience encompasses the entire interaction between users and products, usability represents a critical subset of UX — an essential component alongside accessibility, aesthetics, and emotional engagement.",
}

export const processPhases: ProcessPhase[] = [
  {
    id: "ideate",
    title: "Ideate",
    summary: "Understand the problem space and the people in it.",
    steps: [
      {
        title: "Brainstorming",
        description: "Collaborative ideation sessions to generate innovative solutions.",
      },
      {
        title: "Competitive Analysis",
        description: "Researching the market landscape and identifying opportunities.",
      },
      {
        title: "User Empathy",
        description: "Understanding user behaviours, motivations, and pain points.",
      },
      {
        title: "Persona Creation",
        description: "Developing detailed user personas to guide design decisions.",
      },
    ],
    promptCategories: ["research", "ideation"],
  },
  {
    id: "create",
    title: "Create",
    summary: "Give the solution structure, flow and behaviour.",
    steps: [
      {
        title: "User Flows & Journey Mapping",
        description: "Visualising user pathways and touchpoint interactions.",
      },
      {
        title: "Wireframing",
        description: "Structuring layouts and defining content hierarchy.",
      },
      {
        title: "Information Architecture",
        description: "Organising content for optimal user navigation.",
      },
      {
        title: "Interaction Design",
        description: "Crafting intuitive user interface behaviours.",
      },
    ],
    promptCategories: ["ux-thinking", "ui-exploration", "visual-direction"],
  },
  {
    id: "validate",
    title: "Validate",
    summary: "Make it real, put it in front of people, refine.",
    steps: [
      {
        title: "Mock-ups (Visual Design)",
        description: "Creating high-fidelity visual representations.",
      },
      {
        title: "Design Reviews",
        description: "Collaborative evaluation with stakeholders and team members.",
      },
      {
        title: "Prototyping",
        description: "Building interactive models for user testing.",
      },
      {
        title: "Evaluation",
        description: "Analysing user feedback and performance metrics to refine solutions.",
      },
    ],
    promptCategories: ["critique", "refinement"],
  },
]

/** What each phase hands to the next one. */
export const phaseDetails: Record<
  ProcessPhase["id"],
  { duration: string; who: string; deliverables: string[]; exit: string }
> = {
  ideate: {
    duration: "1–2 weeks",
    who: "Product designer, PM, a developer for feasibility",
    deliverables: ["Problem statement", "Competitor teardown", "Personas", "How-might-we list"],
    exit: "Everyone can say the problem in one sentence, and agrees on who it's for.",
  },
  create: {
    duration: "2–4 weeks",
    who: "Product + visual designers, motion when needed",
    deliverables: ["User flows", "Wireframes", "IA map", "Interaction specs"],
    exit: "Flows cover the happy path, edge cases and empty, loading and error states.",
  },
  validate: {
    duration: "1–2 weeks, then ongoing",
    who: "Whole squad, plus 5–8 real users",
    deliverables: ["High-fidelity mock-ups", "Clickable prototype", "Test findings", "Handoff file"],
    exit: "Findings are fixed or logged, and the file passes the handoff checklist.",
  },
}

export const designPrinciples = [
  {
    title: "Start with the problem, not the pixels",
    body: "No screens until we can name the user, the pain and the metric we want to move.",
  },
  {
    title: "Show, don’t describe",
    body: "A rough prototype beats a long explanation. Share early, share ugly.",
  },
  {
    title: "Design every state",
    body: "Empty, loading, error, long text, no permission. The edge cases are the product.",
  },
  {
    title: "Accessible by default",
    body: "Contrast, focus states and readable type are part of done, not a later pass.",
  },
  {
    title: "One source of truth",
    body: "Components and tokens live in the library. Detached instances are a smell.",
  },
  {
    title: "Close the loop",
    body: "After launch, check the numbers and the feedback. Then iterate.",
  },
]

export const reviewLevels = [
  {
    level: "Desk check",
    when: "Any time, 10 minutes",
    who: "One teammate",
    focus: "Quick gut check on direction and obvious misses.",
  },
  {
    level: "Studio critique",
    when: "Wednesday studio meeting",
    who: "The design team",
    focus: "Pressure-test flows, hierarchy and visual craft.",
  },
  {
    level: "Stakeholder review",
    when: "End of Create and Validate",
    who: "PM, tech lead, client",
    focus: "Business fit, feasibility and sign-off.",
  },
]

export const handoffChecklist = [
  "Pages named and ordered: Cover, Flows, Screens, Components, Archive",
  "Every screen uses library components and tokens",
  "All states designed: empty, loading, error, success",
  "Responsive breakpoints shown for key screens",
  "Interactions and motion noted on the frame",
  "Copy final and spell-checked",
  "Contrast checked with Stark",
  "Ready-for-dev sections marked in Dev Mode",
]

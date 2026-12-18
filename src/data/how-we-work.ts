import type { Discipline } from "./team"

/**
 * PLACEHOLDER working agreements for the How we work page.
 * Drafted from the studio hub brief: confirm each point with the people who
 * run it before treating it as policy.
 */
export type Section = { title: string; points: string[] }

export const workModes = {
  internal: {
    label: "Internal work",
    blurb: "Our own products and tools. We set the pace, so the structure stays light.",
    sections: [
      { title: "Review", points: ["Peer review in the weekly design meeting.", "One reviewer named per project, not per file."] },
      { title: "Handoff", points: ["Engineering gets the linked file plus a short written note.", "Changes after handoff go through the project channel."] },
      { title: "Rhythm", points: ["Daily stand-up in Slack.", "Weekly show-and-tell at the studio meeting."] },
      { title: "Security", points: ["Standard studio practice: no shared passwords in chat."] },
    ] as Section[],
  },
  client: {
    label: "Client work",
    blurb: "A different job: review structures, handoff expectations and security that internal work doesn't have.",
    sections: [
      { title: "Review", points: ["Internal review first, then the client. Nothing reaches the client unreviewed.", "Written sign-off at each stage, kept with the project."] },
      { title: "Handoff", points: ["Agreed handoff format is part of the kickoff.", "Specs, states and edge cases documented, not implied."] },
      { title: "Rhythm", points: ["Fixed check-ins with the client point of contact.", "Status posted to the project channel every week."] },
      { title: "Security", points: ["Client files stay in the client's agreed location.", "No client material in public channels or personal drives.", "Access is limited to the people on the project."] },
    ] as Section[],
  },
}

export type DisciplineGuide = {
  discipline: Discipline
  firstWeek: string
  tools: string[]
  where: string
  naming: string
  finished: string
}

export const disciplineGuides: DisciplineGuide[] = [
  {
    discipline: "product",
    firstWeek: "Get access to the project's Figma and Claude workspace, read the last research round, then shadow a review.",
    tools: ["Figma", "FigJam", "Claude artifacts", "Claude Code", "Maze"],
    where: "Claude artifacts, Claude Code and Figma, increasingly less Figma alone.",
    naming: "Project / Flow / Screen, e.g. Dextr / Orders / Ticket. Versions live in Figma history, not the name.",
    finished: "Flows, states and edge cases handed off with a written spec, reviewed by the project reviewer.",
  },
  {
    discipline: "visual",
    firstWeek: "Walk the brand and design-system files, then take a small polish task on a live project.",
    tools: ["Figma", "Illustrator", "Photoshop", "Jitter"],
    where: "Figma and asset drives. Brand material spans both, so check the file index first.",
    naming: "Brand / Surface / Version, e.g. Lumen / Onboarding / v3.",
    finished: "Pixel-checked against the system, with accessible contrast and exported assets.",
  },
  {
    discipline: "graphic",
    firstWeek: "Meet the Hype Makers about brand assets, then try a social tile or event graphic end to end.",
    tools: ["Illustrator", "Photoshop", "InDesign", "Figma", "ChatGPT"],
    where: "Several places per piece: Illustrator, Figma, ChatGPT, local files and the browser.",
    naming: "Campaign_Asset_Size_Version, e.g. Staycation_Poster_A3_v2. Source files linked in the index.",
    finished: "Print and screen exports delivered, source file linked, brand-checked.",
  },
  {
    discipline: "motion",
    firstWeek: "Set up local project storage, review the motion presets, then rebuild a small existing animation.",
    tools: ["After Effects", "Rive", "Jitter", "Spline", "Premiere Pro"],
    where: "After Effects, Rive and large local files that never belong in a shared doc tool.",
    naming: "Project_Scene_Version, e.g. Ally_Intro_v4. Heavy files stay on the drive; the index links them.",
    finished: "Rendered at the agreed spec with a preview link, plus a short note on timing and easing.",
  },
]

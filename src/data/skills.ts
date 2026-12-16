export type SkillPlatform = "claude" | "chatgpt"
export type SkillKind = "Skill" | "Feature" | "Connector"
export type SkillPhase = "Ideate" | "Create" | "Validate"

export type StudioSkill = {
  id: string
  name: string
  platform: SkillPlatform
  kind: SkillKind
  phase: SkillPhase
  /** One line on what it is. */
  summary: string
  /** How a designer here would actually use it. */
  designUse: string
  /** A starter message to paste in. */
  starter: string
}

export const platforms: Record<SkillPlatform, { label: string; url: string }> = {
  claude: { label: "Claude", url: "https://claude.ai" },
  chatgpt: { label: "ChatGPT", url: "https://chatgpt.com" },
}

export const skillPhases: SkillPhase[] = ["Ideate", "Create", "Validate"]

export const skills: StudioSkill[] = [
  // ───────── Claude ─────────
  {
    id: "claude-research",
    name: "Research",
    platform: "claude",
    kind: "Feature",
    phase: "Ideate",
    summary: "Searches the web and your connected tools, then writes a cited report.",
    designUse: "Competitor teardowns, domain research and market scans before a kickoff.",
    starter:
      "Research how the top 5 products in [domain] handle [flow, e.g. onboarding]. Compare patterns, call out what users complain about, and cite every source.",
  },
  {
    id: "claude-projects",
    name: "Projects",
    platform: "claude",
    kind: "Feature",
    phase: "Ideate",
    summary: "A workspace that keeps files and instructions so every chat starts with context.",
    designUse: "One project per client: brief, brand rules and past decisions always loaded.",
    starter:
      "Using the brief and brand notes in this project, list the open questions we still need answered before design starts.",
  },
  {
    id: "claude-artifacts",
    name: "Artifacts",
    platform: "claude",
    kind: "Feature",
    phase: "Create",
    summary: "Builds working pages, prototypes and small tools beside the chat.",
    designUse: "Quick clickable prototypes and interactive concept demos to test an idea.",
    starter:
      "Build a clickable prototype of [screen] with 3 states: empty, filled and error. Keep it minimal and use [brand colour].",
  },
  {
    id: "claude-frontend-design",
    name: "Frontend Design",
    platform: "claude",
    kind: "Skill",
    phase: "Create",
    summary: "Pushes Claude toward distinctive, production-grade interfaces instead of generic ones.",
    designUse: "Turn a rough layout idea into polished HTML and CSS you can hand to engineering.",
    starter:
      "Use the frontend design skill to build a landing page for [product]. Direction: [mood words]. Avoid generic gradients and default fonts.",
  },
  {
    id: "claude-canvas-design",
    name: "Canvas Design",
    platform: "claude",
    kind: "Skill",
    phase: "Create",
    summary: "Creates posters and static visual pieces as PNG or PDF.",
    designUse: "Event posters, celebration cards and social tiles for studio rituals.",
    starter:
      "Use the canvas design skill to make a poster for our [event] on [date]. Tone: [playful / calm]. Output a PDF.",
  },
  {
    id: "claude-theme-factory",
    name: "Theme Factory",
    platform: "claude",
    kind: "Skill",
    phase: "Create",
    summary: "Applies a consistent colour and font theme to slides, docs and pages.",
    designUse: "Restyle a deck or one-pager to match a client or KV theme in one pass.",
    starter: "Use the theme factory skill to restyle this deck in a clean, high-contrast theme.",
  },
  {
    id: "claude-pptx",
    name: "PowerPoint (pptx)",
    platform: "claude",
    kind: "Skill",
    phase: "Validate",
    summary: "Creates and edits real .pptx decks, with layouts and speaker notes.",
    designUse: "Design-review and stakeholder decks built from your notes in minutes.",
    starter:
      "Create a 10-slide design review deck from these notes: problem, explorations, chosen direction, open risks, next steps.",
  },
  {
    id: "claude-doc-coauthoring",
    name: "Doc Co-authoring",
    platform: "claude",
    kind: "Skill",
    phase: "Validate",
    summary: "Walks you through drafting a doc: gather context, refine sections, then test it on a reader.",
    designUse: "Design specs, handoff notes and rationale docs that other people can actually follow.",
    starter: "Help me co-author a design rationale doc for [feature]. Start by asking me what you need.",
  },
  {
    id: "claude-skill-creator",
    name: "Skill Creator",
    platform: "claude",
    kind: "Skill",
    phase: "Create",
    summary: "Helps you write your own skill: a reusable folder of instructions Claude loads when relevant.",
    designUse: "Package a studio routine, like our handoff checklist or naming rules, so anyone can reuse it.",
    starter:
      "Use skill creator to turn our design handoff checklist into a skill. I'll paste the checklist next.",
  },
  {
    id: "claude-figma",
    name: "Figma connector",
    platform: "claude",
    kind: "Connector",
    phase: "Create",
    summary: "Lets Claude read Figma files and turn designs into code, or code into designs.",
    designUse: "Check a frame against the build, or generate code from a selected component.",
    starter: "Read this Figma frame [link] and list every spacing and colour that isn't a token.",
  },
  {
    id: "claude-chrome",
    name: "Claude in Chrome",
    platform: "claude",
    kind: "Feature",
    phase: "Validate",
    summary: "Works inside your browser: clicks through pages, fills forms and reports back.",
    designUse: "Walk a staging build and log visual bugs, broken states and copy mistakes.",
    starter: "Open [staging URL], click through the checkout flow, and list every UI inconsistency you see.",
  },
  {
    id: "claude-code",
    name: "Claude Code",
    platform: "claude",
    kind: "Feature",
    phase: "Create",
    summary: "A coding agent that edits a real project from your terminal or the desktop app.",
    designUse: "Designers shipping their own small changes: copy, spacing, colours and components.",
    starter: "Change the primary button radius to match the design file, and show me a screenshot.",
  },

  // ───────── ChatGPT ─────────
  {
    id: "chatgpt-deep-research",
    name: "Deep research",
    platform: "chatgpt",
    kind: "Feature",
    phase: "Ideate",
    summary: "Runs a long multi-source investigation and returns a structured, cited report.",
    designUse: "Market and user research when you need breadth before a kickoff.",
    starter:
      "Run deep research on how people in [country] use [product type]. Include behaviours, pain points and notable competitors, with sources.",
  },
  {
    id: "chatgpt-projects",
    name: "Projects",
    platform: "chatgpt",
    kind: "Feature",
    phase: "Ideate",
    summary: "Groups chats, files and custom instructions for one piece of work.",
    designUse: "Keep a client's brief, notes and past explorations together in one place.",
    starter: "From the files in this project, summarise the brief in 5 bullets and list what's unclear.",
  },
  {
    id: "chatgpt-images",
    name: "Image generation",
    platform: "chatgpt",
    kind: "Feature",
    phase: "Create",
    summary: "Generates and edits images from text and reference pictures, right in the chat.",
    designUse: "Moodboards, illustration directions and quick visual explorations.",
    starter:
      "Create 4 moodboard tiles for [brand]: [3 adjectives], palette of [colours], editorial and calm. No text in the images.",
  },
  {
    id: "chatgpt-canvas",
    name: "Canvas",
    platform: "chatgpt",
    kind: "Feature",
    phase: "Create",
    summary: "A side editor for writing and code where you refine a draft with targeted edits.",
    designUse: "Polish UX copy, microcopy and small front-end snippets side by side.",
    starter: "Open canvas and rewrite this onboarding copy to be shorter and friendlier. Keep each line under 8 words.",
  },
  {
    id: "chatgpt-custom-gpts",
    name: "Custom GPTs",
    platform: "chatgpt",
    kind: "Feature",
    phase: "Create",
    summary: "Your own packaged assistant with fixed instructions, files and tools.",
    designUse: "A studio GPT that knows our naming, tone and handoff rules.",
    starter: "Help me design a custom GPT that reviews UX copy against our tone guide. What instructions should it have?",
  },
  {
    id: "chatgpt-data",
    name: "Data analysis",
    platform: "chatgpt",
    kind: "Feature",
    phase: "Validate",
    summary: "Reads spreadsheets and CSVs, runs the numbers and draws charts.",
    designUse: "Turn survey results and usability test sheets into findings you can show.",
    starter: "Analyse this usability test CSV. Which tasks failed most, and what patterns show up by user group?",
  },
  {
    id: "chatgpt-agent",
    name: "Agent mode",
    platform: "chatgpt",
    kind: "Feature",
    phase: "Validate",
    summary: "Uses a browser to carry out multi-step tasks for you and reports back.",
    designUse: "Audit a live site against a checklist, or gather references from many pages.",
    starter: "Visit [URL] and check every page against this list: heading hierarchy, contrast, empty states.",
  },
  {
    id: "chatgpt-voice",
    name: "Voice mode",
    platform: "chatgpt",
    kind: "Feature",
    phase: "Ideate",
    summary: "Talk to it out loud, hands-free.",
    designUse: "Think aloud through a problem, or rehearse a design review before presenting.",
    starter: "I'll talk you through my design review. Interrupt me when something isn't clear.",
  },
]

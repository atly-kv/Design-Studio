export type PromptCategoryId =
  | "research"
  | "ideation"
  | "ux-thinking"
  | "ui-exploration"
  | "visual-direction"
  | "motion"
  | "critique"
  | "refinement"

export type PromptCategory = {
  id: PromptCategoryId
  label: string
  description: string
  /** Which phase of the UX design process this category supports */
  phase: "Ideate" | "Create" | "Validate"
}

export const promptCategories: PromptCategory[] = [
  {
    id: "research",
    label: "Research",
    description: "Frame the problem, understand users and the market.",
    phase: "Ideate",
  },
  {
    id: "ideation",
    label: "Ideation",
    description: "Generate concepts and alternative directions fast.",
    phase: "Ideate",
  },
  {
    id: "ux-thinking",
    label: "UX Thinking",
    description: "Flows, information architecture and edge cases.",
    phase: "Create",
  },
  {
    id: "ui-exploration",
    label: "UI Exploration",
    description: "Layouts, components, states and microcopy.",
    phase: "Create",
  },
  {
    id: "visual-direction",
    label: "Visual Direction",
    description: "Moodboards, colour, type and brand expression.",
    phase: "Create",
  },
  {
    id: "motion",
    label: "Motion",
    description: "Animation concepts, timing and storyboards.",
    phase: "Create",
  },
  {
    id: "critique",
    label: "Critique",
    description: "Pressure-test decisions before review.",
    phase: "Validate",
  },
  {
    id: "refinement",
    label: "Refinement",
    description: "Polish, accessibility and handoff readiness.",
    phase: "Validate",
  },
]

export type Prompt = {
  id: string
  category: PromptCategoryId
  title: string
  /** Use {{variable}} placeholders; the library turns them into inputs */
  body: string
  /** Created by someone in the studio (stored locally) */
  custom?: boolean
}

export const prompts: Prompt[] = [
  // Research
  {
    id: "research-problem-frame",
    category: "research",
    title: "Problem framing brief",
    body: `Act as a senior UX researcher. I'm designing {{product}} for {{audience}}.

1. Restate the core problem in one sentence, from the user's point of view.
2. List the assumptions we're making and rate each by risk (high / medium / low).
3. Suggest 5 research questions that would de-risk the riskiest assumptions.
4. Recommend the cheapest method to answer each question within {{timeline}}.`,
  },
  {
    id: "research-competitive",
    category: "research",
    title: "Competitive teardown",
    body: `Compare how {{competitors}} handle {{feature}}.

For each product, summarise: the entry point, number of steps, key UI patterns, what they do unusually well, and where users likely get stuck. Finish with a table of patterns we should adopt, adapt or avoid for {{product}}, and one opportunity none of them cover.`,
  },
  {
    id: "research-interview-guide",
    category: "research",
    title: "User interview guide",
    body: `Write a 30-minute interview guide to understand how {{audience}} currently {{task}}.

Include: a warm-up, 8 open-ended questions that avoid leading language, follow-up probes for each, and a closing question. Flag any question that might bias answers and suggest a neutral alternative.`,
  },
  {
    id: "research-persona",
    category: "research",
    title: "Proto-persona from notes",
    body: `Here are raw research notes:
{{notes}}

Synthesise them into 2 proto-personas. For each: goals, frustrations, context of use, tech comfort, a representative quote, and the one thing {{product}} must get right for them. Clearly mark anything you inferred rather than read in the notes.`,
  },

  // Ideation
  {
    id: "ideation-hmw",
    category: "ideation",
    title: "How Might We expansion",
    body: `Turn this pain point into 10 "How might we…" statements: {{pain_point}}.

Vary the scope — some narrow, some ambitious. Then pick the 3 most promising and sketch one concept for each in 2–3 sentences, including how it would show up in the UI of {{product}}.`,
  },
  {
    id: "ideation-crazy-8s",
    category: "ideation",
    title: "Crazy 8s, written",
    body: `Give me 8 radically different concepts for {{feature}} in {{product}}.

Push range: include one that removes the feature entirely, one that's voice- or gesture-first, one inspired by a non-digital experience, and one that would feel at home in a game. One line each, then the biggest risk of each.`,
  },
  {
    id: "ideation-analogous",
    category: "ideation",
    title: "Analogous inspiration",
    body: `What industries outside software solve a problem similar to {{problem}}?

List 6 analogies (e.g. hospitality, aviation, retail) and for each describe the mechanism that makes it work and how we could translate it into a digital pattern for {{audience}}.`,
  },
  {
    id: "ideation-feature-cuts",
    category: "ideation",
    title: "MVP scope cutter",
    body: `Here's our feature list for {{product}}:
{{features}}

Sort it into Must / Should / Could / Won't for a first release aimed at {{audience}}. Justify each Must in one line tied to a user outcome, and point out any dependencies that change the order.`,
  },

  // UX thinking
  {
    id: "ux-user-flow",
    category: "ux-thinking",
    title: "End-to-end user flow",
    body: `Map the user flow for {{task}} in {{product}}.

List every screen and decision point as numbered steps, including entry points, happy path, alternate paths, and exits. Mark where users need system feedback and where they're most likely to drop off.`,
  },
  {
    id: "ux-edge-cases",
    category: "ux-thinking",
    title: "Edge-case sweep",
    body: `For the screen "{{screen}}" in {{product}}, list edge cases I might have missed.

Cover: empty, loading, partial and error states; very long / very short content; permissions; offline; first-time vs returning users; and localisation. For each, suggest how the UI should respond.`,
  },
  {
    id: "ux-ia",
    category: "ux-thinking",
    title: "Information architecture",
    body: `Propose an information architecture for {{product}} serving {{audience}}.

Give a sitemap (max 3 levels), navigation labels written in the user's language, and a short rationale. Then list 5 card-sorting labels we should test because they're ambiguous.`,
  },
  {
    id: "ux-journey",
    category: "ux-thinking",
    title: "Journey map",
    body: `Create a journey map for {{audience}} trying to {{goal}}.

Stages as columns; rows for actions, thoughts, emotions (low / neutral / high), touchpoints and opportunities. Highlight the single moment of truth that most shapes whether they come back.`,
  },

  // UI exploration
  {
    id: "ui-layout-options",
    category: "ui-exploration",
    title: "Three layout directions",
    body: `Describe 3 distinct layout directions for {{screen}} in {{product}}.

For each: grid and hierarchy, where the primary action sits, the component list, and what kind of user it favours (scanner vs deep reader). Keep it implementable with a component library like shadcn/ui.`,
  },
  {
    id: "ui-states",
    category: "ui-exploration",
    title: "Component state matrix",
    body: `List every state the {{component}} component needs.

Include default, hover, focus-visible, active, disabled, loading, error, success, selected and empty where relevant. For each state give the visual change, the copy (if any), and the accessibility attribute needed.`,
  },
  {
    id: "ui-microcopy",
    category: "ui-exploration",
    title: "Microcopy pass",
    body: `Rewrite the microcopy for {{screen}} in a {{tone}} tone.

Current copy:
{{copy}}

Give me buttons, labels, helper text, empty states and error messages. Keep buttons to 1–3 words, start with a verb, and avoid blame in errors.`,
  },
  {
    id: "ui-dashboard",
    category: "ui-exploration",
    title: "Dashboard content priority",
    body: `I'm designing a dashboard for {{audience}} in {{product}}.

What are the 5 questions they open this screen to answer? Rank them, then suggest the best visual form for each (stat, trend, list, table, chart) and what should be one click away rather than on screen.`,
  },

  // Visual direction
  {
    id: "visual-moodboard",
    category: "visual-direction",
    title: "Moodboard brief",
    body: `Write a moodboard brief for {{project}}. The brand should feel {{adjectives}}.

Cover: 3 visual keywords with references, colour direction (with hex suggestions), type pairing ideas, imagery and illustration style, texture, and 3 things the visual language should never do.`,
  },
  {
    id: "visual-palette",
    category: "visual-direction",
    title: "Accessible colour palette",
    body: `Build a UI colour palette around the brand colour {{hex}}.

Give 10-step tints/shades, neutral greys that harmonise, semantic colours (success, warning, danger, info), and light/dark mode mappings. Check text/background pairs against WCAG AA and flag any that fail.`,
  },
  {
    id: "visual-type-scale",
    category: "visual-direction",
    title: "Type system",
    body: `Suggest a type system for {{project}} using {{typeface}} (or recommend one).

Provide a modular scale for display, headings, body, captions and labels with size, line-height, weight and letter-spacing for desktop and mobile. Explain when to use each level.`,
  },
  {
    id: "visual-campaign",
    category: "visual-direction",
    title: "Campaign creative concepts",
    body: `Give me 5 creative concepts for a {{format}} campaign about {{message}} aimed at {{audience}}.

For each: the big idea in one line, headline options, visual treatment, and how it adapts across social, web banner and print.`,
  },

  // Motion
  {
    id: "motion-storyboard",
    category: "motion",
    title: "Motion storyboard",
    body: `Storyboard a {{duration}}-second motion piece explaining {{message}}.

Break it into shots with timestamps, on-screen visuals, text, transitions and sound cues. Keep the pacing tight and note which shots could be reused as static social posts.`,
  },
  {
    id: "motion-micro",
    category: "motion",
    title: "Micro-interaction spec",
    body: `Design a micro-interaction for {{interaction}} in {{product}}.

Describe trigger, rules, feedback and loops. Specify duration (ms), easing curve, properties animated (prefer transform & opacity), and a reduced-motion fallback.`,
  },
  {
    id: "motion-principles",
    category: "motion",
    title: "Apply the 12 principles",
    body: `I'm animating {{subject}}. Which of the 12 principles of animation matter most here, and how?

For the top 4, give a concrete tweak (timing, anticipation, follow-through, easing) I can apply in {{tool}}.`,
  },
  {
    id: "motion-logo",
    category: "motion",
    title: "Logo animation directions",
    body: `Suggest 4 logo animation directions for {{brand}} whose personality is {{adjectives}}.

For each: concept, keyframe sequence, total duration, and how it ends on a clean static lockup. Include one that works as a 1-second loader.`,
  },

  // Critique
  {
    id: "critique-heuristic",
    category: "critique",
    title: "Heuristic review",
    body: `Review this design against Nielsen's 10 usability heuristics: {{description}}.

For each issue: the heuristic, what's wrong, severity (0–4), and a specific fix. End with the 3 changes that would improve the experience most.`,
  },
  {
    id: "critique-devils-advocate",
    category: "critique",
    title: "Devil's advocate",
    body: `Play a sceptical stakeholder reviewing my design decision: {{decision}}.

Give the 5 hardest questions they'd ask, then help me prepare a clear, evidence-based answer for each. Point out any question I genuinely can't answer yet.`,
  },
  {
    id: "critique-accessibility",
    category: "critique",
    title: "Accessibility audit",
    body: `Audit {{screen}} for accessibility (WCAG 2.2 AA).

Check colour contrast, focus order, target sizes, labels and alt text, motion, and screen-reader announcements. List issues by severity with the exact fix.`,
  },
  {
    id: "critique-review-prep",
    category: "critique",
    title: "Design review prep",
    body: `Help me prepare a 10-minute design review for {{feature}} with {{stakeholders}}.

Structure: context, problem, options explored, recommendation with rationale, open questions, and the specific feedback I'm asking for. Keep it tight.`,
  },

  // Refinement
  {
    id: "refine-polish",
    category: "refinement",
    title: "Polish checklist",
    body: `Create a final polish checklist for {{screen}} before handoff.

Cover spacing and alignment, type consistency, colour tokens, icon sizing, states, responsive behaviour, copy and naming of layers/components.`,
  },
  {
    id: "refine-handoff",
    category: "refinement",
    title: "Developer handoff notes",
    body: `Write developer handoff notes for {{feature}}.

Include component breakdown, tokens used, interactions and states, responsive rules, edge cases, analytics events, and acceptance criteria written as testable statements.`,
  },
  {
    id: "refine-simplify",
    category: "refinement",
    title: "Power of restraint",
    body: `Here's my current design: {{description}}.

What can I remove without hurting the user's goal? Suggest elements to cut, merge or demote, and explain how each change reduces cognitive load.`,
  },
  {
    id: "refine-ab",
    category: "refinement",
    title: "A/B test plan",
    body: `I want to test {{variant_a}} vs {{variant_b}} for {{goal}}.

Write a hypothesis, primary and guardrail metrics, minimum sample considerations, test duration, and how we'll decide. Note anything that could skew results.`,
  },
]

export function extractVariables(body: string): string[] {
  const found = new Set<string>()
  for (const match of body.matchAll(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g)) {
    found.add(match[1]!)
  }
  return [...found]
}

export function fillPrompt(body: string, values: Record<string, string>) {
  return body.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (whole, key: string) => {
    const v = values[key]?.trim()
    return v ? v : whole
  })
}

export function humanizeVariable(v: string) {
  const s = v.replace(/_/g, " ")
  return s.charAt(0).toUpperCase() + s.slice(1)
}

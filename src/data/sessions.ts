export type SessionTopic =
  | "AI"
  | "Figma"
  | "Motion"
  | "3D & XR"
  | "UX"
  | "Accessibility"
  | "Visual"
  | "Tools"

export type SessionLink = {
  label: string
  href?: string
  /** Files attached on the Confluence page (not linkable from here yet) */
  attachment?: boolean
}

export type Session = {
  id: string
  /** ISO date, yyyy-mm-dd */
  date: string
  title: string
  /** Team member ids, or plain names for guest speakers */
  speakers: string[]
  topics: SessionTopic[]
  recording?: string
  resources: SessionLink[]
}

/** Design Studio Up-skilling sessions, migrated from Confluence. */
export const sessions: Session[] = [
  {
    id: "prompting-basics",
    date: "2025-08-13",
    title: "Prompting Basics",
    speakers: ["Padmasree M M"],
    topics: ["AI"],
    resources: [],
  },
  {
    id: "ai-ideation",
    date: "2025-09-02",
    title: "AI for Ideation & Concept Exploration",
    speakers: ["Divya Sajit", "yedhu-krishnan-pg"],
    topics: ["AI"],
    resources: [
      { label: "Floot", href: "https://floot.com/dashboard" },
      {
        label: "Session notes (Google Doc)",
        href: "https://docs.google.com/document/d/1dIpqttJqWZadhi9N7WjH9BpYMa-jssgZaClf74GdEIw/edit?tab=t.0#heading=h.nzw70c6it7ny",
      },
    ],
  },
  {
    id: "figma-basics",
    date: "2025-09-11",
    title: "Figma Basics",
    speakers: ["Deepak Mele Ottappilakkal"],
    topics: ["Figma"],
    resources: [],
  },
  {
    id: "figma-mcp-cursor",
    date: "2025-09-16",
    title: "Figma MCP & Cursor",
    speakers: ["Shylesh S"],
    topics: ["Figma", "AI"],
    resources: [
      {
        label: "Guide to the Figma MCP server",
        href: "https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server",
      },
    ],
  },
  {
    id: "human-centered-ai",
    date: "2025-09-30",
    title: "Human-Centered AI Design & AI Technical Terms",
    speakers: ["yadhukrishnan"],
    topics: ["AI", "UX"],
    resources: [{ label: "Human-Centered AI Design.pdf", attachment: true }],
  },
  {
    id: "figma-advanced-prototyping",
    date: "2025-10-07",
    title: "Figma Advanced Prototyping",
    speakers: ["nithin-m-warrier"],
    topics: ["Figma"],
    resources: [
      {
        label: "Presentation",
        href: "https://www.figma.com/proto/83XdoARPZH3AUUxuawTzM0/Workspace?node-id=1278-2434&p=f&viewport=-4397%2C-253%2C0.11&t=cc0FfAe3eq3S9QMj-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1278%3A2434",
      },
      {
        label: "Figma file",
        href: "https://www.figma.com/design/83XdoARPZH3AUUxuawTzM0/Workspace?node-id=1278-2434&t=cc0FfAe3eq3S9QMj-11",
      },
    ],
  },
  {
    id: "jitter-basics",
    date: "2025-10-14",
    title: "Jitter Basics",
    speakers: ["atly-k-joseph"],
    topics: ["Motion", "Tools"],
    recording:
      "https://drive.google.com/drive/u/0/folders/11A7e_G9cznheMzKVUW1XTLHltZGmTZFd",
    resources: [{ label: "Jitter", href: "https://jitter.video/files/" }],
  },
  {
    id: "ar-vr-design",
    date: "2025-10-29",
    title: "Intro to AR/VR Design & Case Studies",
    speakers: ["abhina-a", "jaikrishna-tj"],
    topics: ["3D & XR"],
    resources: [
      {
        label: "Presentation",
        href: "https://www.figma.com/slides/YP4wwf1GeEdMJy4hdYVCmi/Intro-to-AR-VR-Design---Case-studies?node-id=2-42&t=wbhEb5VS7cdbhZjB-1",
      },
    ],
  },
  {
    id: "ai-everyday-design",
    date: "2025-11-04",
    title: "AI for Everyday Design",
    speakers: ["advaith-ma"],
    topics: ["AI"],
    recording:
      "https://drive.google.com/file/d/12o8UEV9pN4rKLofs7Ll_QW6SVAiL-xno/view",
    resources: [],
  },
  {
    id: "spline-basics",
    date: "2025-11-11",
    title: "Spline Basics",
    speakers: ["yedhu-krishnan-pg"],
    topics: ["3D & XR", "Tools"],
    recording:
      "https://drive.google.com/file/d/1oUuwLC-nHC8ctkD4Z9I3PvEeZ9eZs3Tp/view",
    resources: [
      { label: "Spline — free 3D design tool", href: "https://spline.design/" },
    ],
  },
  {
    id: "accessibility-awareness",
    date: "2025-11-25",
    title: "Accessibility Awareness",
    speakers: ["diya-lekshmi-b"],
    topics: ["Accessibility", "UX"],
    recording:
      "https://drive.google.com/file/d/1WwbK1gnePXUN1i8fTyOeBGwuLFsunBbZ/view",
    resources: [
      {
        label: "axe DevTools",
        href: "https://chromewebstore.google.com/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd",
      },
      { label: "Stark", href: "https://www.getstark.co/" },
    ],
  },
  {
    id: "narrative-driven-ux",
    date: "2025-12-03",
    title: "Narrative Driven UX",
    speakers: ["nithara-susan-jacob"],
    topics: ["UX"],
    recording:
      "https://drive.google.com/file/d/1fV0ju5Mvs4BUEfmqjUWFLzMDNXQBmLL-/view",
    resources: [{ label: "Zomato UX Narrative Sheet.pdf", attachment: true }],
  },
  {
    id: "brain-rules",
    date: "2025-12-10",
    title: "Brain Rules",
    speakers: ["Divya Sajit"],
    topics: ["UX"],
    recording:
      "https://drive.google.com/file/d/1dWILYFuCn1AsqcNF1NkLbTRO7nYfXD3U/view",
    resources: [
      {
        label: "100 Things Every Designer Needs to Know About People.pdf",
        attachment: true,
      },
    ],
  },
  {
    id: "design-that-gets-results",
    date: "2025-12-16",
    title: "Design that Gets Results",
    speakers: ["Aparna Ravindranath"],
    topics: ["UX", "Visual"],
    recording:
      "https://drive.google.com/file/d/1bqi9Cub_uqUpsvPH-5LqupvGOobm7kU-/view",
    resources: [
      {
        label: "Design That Gets Results (slides)",
        href: "https://www.figma.com/slides/E65gZEyrHq3B6LuEpIXMh6/Design-That-Gets-Results?t=Dr3UZlPVPzdF4iEY-6",
      },
    ],
  },
  {
    id: "chrome-devtools",
    date: "2026-01-06",
    title: "Chrome DevTools for Designers",
    speakers: ["mohammed-shamil"],
    topics: ["Tools"],
    recording:
      "https://drive.google.com/file/d/1wADYiHwI9TLko12qrdcWxBXQ1pFOUl7A/view",
    resources: [
      {
        label: "CSS Peeper",
        href: "https://chromewebstore.google.com/detail/css-peeper/mbnbehikldjhnfehhnaidhjhoofhpehk",
      },
      {
        label: "Wappalyzer",
        href: "https://chromewebstore.google.com/detail/wappalyzer-technology-pro/gppongmhjkpfnbhagpmjfkannfbllamg?hl=en",
      },
      {
        label: "VisBug",
        href: "https://chromewebstore.google.com/detail/visbug/cdockenadnadldjbbgcallicgledbeoc",
      },
      {
        label: "Silktide Accessibility Checker",
        href: "https://chromewebstore.google.com/detail/silktide-accessibility-ch/mpobacholfblmnpnfbiomjkecoojakah",
      },
      {
        label: "Designer Tools (rulers)",
        href: "https://chromewebstore.google.com/detail/designer-tools/jiiidpmjdakhbgkbdchmhmnfbdebfnhp?hl=en",
      },
      {
        label: "Presentation deck (Canva)",
        href: "https://www.canva.com/design/DAG9klBBxXs/bkxtPIA5Q1Rh9OnrfrV1gQ/edit?utm_content=DAG9klBBxXs&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
      },
    ],
  },
  {
    id: "principles-of-animation",
    date: "2026-01-13",
    title: "Principles of Animation",
    speakers: ["athul-mohan"],
    topics: ["Motion"],
    recording:
      "https://drive.google.com/file/d/1diNivXYe23evXx2ftW84JUNAT1cZWRWO/view",
    resources: [
      {
        label: "Presentation (Google Slides)",
        href: "https://docs.google.com/presentation/d/13AbC0xmaOcNIyEGxCGWZCXdOJ4bOSQDqV63CeZftal4/edit?usp=sharing",
      },
    ],
  },
  {
    id: "power-of-restraint",
    date: "2026-01-27",
    title: "Power of Restraint in Design",
    speakers: ["george-paul"],
    topics: ["Visual"],
    recording:
      "https://drive.google.com/file/d/1mTwh539AtelYyMR1Aw84AQHRbAnFK8wo/view",
    resources: [{ label: "power of restraint.pdf", attachment: true }],
  },
]

export const sessionTopics: SessionTopic[] = [
  "AI",
  "Figma",
  "UX",
  "Visual",
  "Motion",
  "3D & XR",
  "Accessibility",
  "Tools",
]

/** Sessions newest first */
export const sessionsByDateDesc = [...sessions].sort((a, b) =>
  b.date.localeCompare(a.date)
)

/** Parse yyyy-mm-dd as a local date (avoids UTC off-by-one) */
export function parseLocalDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(y!, m! - 1, d!)
}

const monthShort = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

/** Deterministic date formatting (same on server and client) */
export function formatSessionDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  return { day: String(d), month: monthShort[m! - 1]!, year: String(y) }
}

export function sessionsForSpeaker(memberId: string) {
  return sessions.filter((s) => s.speakers.includes(memberId))
}

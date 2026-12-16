import { cn } from "@/lib/utils"

type IconProps = { className?: string }

/** Official marks (simple-icons), tinted with CSS masks so they follow brand colour. */
function MaskIcon({
  src,
  label,
  className,
  color,
}: {
  src: string
  label: string
  className?: string
  color: string
}) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn("inline-block size-5 shrink-0", className)}
      style={{
        backgroundColor: color,
        WebkitMask: `url(${src}) center / contain no-repeat`,
        mask: `url(${src}) center / contain no-repeat`,
      }}
    />
  )
}

export function ClaudeIcon({ className }: IconProps) {
  return <MaskIcon src="/logos/claude.svg" label="Claude" color="#D97757" className={className} />
}

export function ChatGPTIcon({ className }: IconProps) {
  return <MaskIcon src="/logos/openai.svg" label="ChatGPT" color="currentColor" className={className} />
}

export function FigmaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 38 57" className={cn("size-5", className)} role="img" aria-label="Figma">
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
    </svg>
  )
}

/** Logo files in /public/logos. `tint` means a one-colour SVG painted in the brand colour. */
const toolLogos: Record<string, { src: string; tint?: string }> = {
  Spline: { src: "/logos/spline.png" },
  Jitter: { src: "/logos/jitter.png" },
  Stark: { src: "/logos/getstark.png" },
  "axe DevTools": { src: "/logos/deque.png" },
  "Silktide Accessibility Checker": { src: "/logos/silktide.jpg" },
  "CSS Peeper": { src: "/logos/csspeeper.png" },
  Floot: { src: "/logos/floot.png" },
  Midjourney: { src: "/logos/midjourney.png" },
  Notion: { src: "/logos/notion.png" },
  Maze: { src: "/logos/maze.png" },
  Jira: { src: "/logos/jira.svg", tint: "#0052CC" },
  Wappalyzer: { src: "/logos/wappalyzer.svg", tint: "#4608AD" },
  Illustrator: { src: "/logos/adobeillustrator.svg", tint: "#FF9A00" },
  Photoshop: { src: "/logos/adobephotoshop.svg", tint: "#31A8FF" },
  InDesign: { src: "/logos/adobeindesign.svg", tint: "#FF3366" },
  "After Effects": { src: "/logos/adobeaftereffects.svg", tint: "#9999FF" },
  "Premiere Pro": { src: "/logos/adobepremierepro.svg", tint: "#9999FF" },
}

/** Fallback tile colours for tools without a logo file. */
const monogramTones: Record<string, string> = {
  VisBug: "#E8463B",
  "Designer Tools": "#1F8A5B",
  FigJam: "#A259FF",
}

/** A square logo tile for a tool or AI platform. */
export function ToolLogo({ name, className }: { name: string; className?: string }) {
  const box = cn(
    "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white",
    className
  )
  const key = name.toLowerCase()
  if (key.startsWith("claude")) return <span className={box}><ClaudeIcon className="size-[60%]" /></span>
  if (key.startsWith("chatgpt")) return <span className={box}><ChatGPTIcon className="size-[55%] text-black" /></span>
  if (key === "figma" || key.startsWith("figma ")) return <span className={box}><FigmaIcon className="size-[45%]" /></span>
  const logo = toolLogos[name]
  if (logo?.tint) {
    return (
      <span className={box}>
        <MaskIcon src={logo.src} label={name} color={logo.tint} className="size-[60%]" />
      </span>
    )
  }
  if (logo) {
    return (
      <span className={box}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo.src} alt={name} className="size-[70%] object-contain" />
      </span>
    )
  }
  const tone = monogramTones[name] ?? "#03AEEE"
  return (
    <span className={cn(box, "border-0 text-sm font-semibold text-white")} style={{ background: tone }}>
      {name.replace(/[^A-Za-z]/g, "").slice(0, 1).toUpperCase()}
    </span>
  )
}

export function PlatformIcon({
  platform,
  className,
}: {
  platform: "claude" | "chatgpt"
  className?: string
}) {
  return platform === "claude" ? <ClaudeIcon className={className} /> : <ChatGPTIcon className={className} />
}

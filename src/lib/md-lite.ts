/**
 * A deliberately small markdown dialect for blog posts:
 * paragraphs, ## / ### headings, - and 1. lists, > quotes,
 * **bold**, *italic* and [links](https://…). Nothing else is interpreted,
 * and links are limited to http(s) and mailto.
 */

export type Inline =
  | { t: "text"; v: string }
  | { t: "b"; v: string }
  | { t: "i"; v: string }
  | { t: "a"; v: string; href: string }

export type Block =
  | { t: "p" | "h2" | "h3" | "quote"; v: string }
  | { t: "ul" | "ol"; items: string[] }

const SAFE_URL = /^(https?:\/\/|mailto:)/i

export function safeUrl(url: string) {
  return SAFE_URL.test(url.trim()) ? url.trim() : null
}

export function parseInline(src: string): Inline[] {
  const out: Inline[] = []
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(src))) {
    if (m.index > last) out.push({ t: "text", v: src.slice(last, m.index) })
    if (m[1] !== undefined) out.push({ t: "b", v: m[1] })
    else if (m[2] !== undefined) out.push({ t: "i", v: m[2] })
    else {
      const href = safeUrl(m[4]!)
      out.push(href ? { t: "a", v: m[3]!, href } : { t: "text", v: m[3]! })
    }
    last = m.index + m[0].length
  }
  if (last < src.length) out.push({ t: "text", v: src.slice(last) })
  return out
}

export function parseBlocks(body: string): Block[] {
  return body
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((block): Block => {
      const lines = block.split("\n")
      if (lines.every((l) => /^\s*[-*] /.test(l)))
        return { t: "ul", items: lines.map((l) => l.replace(/^\s*[-*] /, "")) }
      if (lines.every((l) => /^\s*\d+\. /.test(l)))
        return { t: "ol", items: lines.map((l) => l.replace(/^\s*\d+\. /, "")) }
      if (lines.every((l) => l.startsWith(">")))
        return { t: "quote", v: lines.map((l) => l.replace(/^>\s?/, "")).join("\n") }
      if (block.startsWith("### ")) return { t: "h3", v: block.slice(4) }
      if (block.startsWith("## ")) return { t: "h2", v: block.slice(3) }
      return { t: "p", v: block }
    })
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

function inlineHtml(src: string) {
  return parseInline(src)
    .map((n) => {
      const v = esc(n.v).replace(/\n/g, "<br>")
      if (n.t === "b") return `<strong>${v}</strong>`
      if (n.t === "i") return `<em>${v}</em>`
      if (n.t === "a") return `<a href="${esc(n.href)}">${v}</a>`
      return v
    })
    .join("")
}

/** Markdown -> HTML for loading a post into the editor. Everything is escaped. */
export function markdownToHtml(md: string) {
  return parseBlocks(md)
    .map((b) => {
      if ("items" in b) {
        const items = b.items.map((i) => `<li>${inlineHtml(i)}</li>`).join("")
        return b.t === "ul" ? `<ul>${items}</ul>` : `<ol>${items}</ol>`
      }
      const inner = inlineHtml(b.v)
      if (b.t === "h2") return `<h2>${inner}</h2>`
      if (b.t === "h3") return `<h3>${inner}</h3>`
      if (b.t === "quote") return `<blockquote>${inner}</blockquote>`
      return `<p>${inner}</p>`
    })
    .join("")
}

function inlineMd(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return (node.textContent ?? "").replace(/ /g, " ")
  if (!(node instanceof HTMLElement)) return ""
  const inner = Array.from(node.childNodes).map(inlineMd).join("")
  switch (node.tagName) {
    case "B":
    case "STRONG":
      return inner.trim() ? `**${inner}**` : inner
    case "I":
    case "EM":
      return inner.trim() ? `*${inner}*` : inner
    case "A": {
      const href = safeUrl(node.getAttribute("href") ?? "")
      return href && inner.trim() ? `[${inner}](${href})` : inner
    }
    case "BR":
      return "\n"
    default:
      return inner
  }
}

/** Editor DOM -> markdown. Unknown tags fall back to their text. */
export function htmlToMarkdown(root: HTMLElement): string {
  const out: string[] = []
  const flushInline = (nodes: Node[]) => {
    const t = nodes.map(inlineMd).join("").trim()
    if (t) out.push(t)
  }
  let loose: Node[] = []
  for (const node of Array.from(root.childNodes)) {
    const tag = node instanceof HTMLElement ? node.tagName : ""
    if (["P", "DIV", "H1", "H2", "H3", "H4", "UL", "OL", "BLOCKQUOTE"].includes(tag)) {
      flushInline(loose)
      loose = []
      const el = node as HTMLElement
      if (tag === "UL" || tag === "OL") {
        const items = Array.from(el.children).map((li) => inlineMd(li).trim()).filter(Boolean)
        if (items.length)
          out.push(items.map((t, i) => (tag === "UL" ? `- ${t}` : `${i + 1}. ${t}`)).join("\n"))
      } else if (tag === "H1" || tag === "H2") {
        const t = inlineMd(el).trim()
        if (t) out.push(`## ${t}`)
      } else if (tag === "H3" || tag === "H4") {
        const t = inlineMd(el).trim()
        if (t) out.push(`### ${t}`)
      } else if (tag === "BLOCKQUOTE") {
        const t = inlineMd(el).trim()
        if (t) out.push(t.split("\n").map((l) => `> ${l}`).join("\n"))
      } else {
        const t = inlineMd(el).trim()
        if (t) out.push(t)
      }
    } else {
      loose.push(node)
    }
  }
  flushInline(loose)
  return out.join("\n\n")
}

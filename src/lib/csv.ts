/** Minimal RFC-4180 CSV parser (quotes, escaped quotes, newlines in cells). */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ""
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"'
        i++
      } else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"') quoted = true
    else if (c === ",") {
      row.push(cell)
      cell = ""
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++
      row.push(cell)
      rows.push(row)
      row = []
      cell = ""
    } else cell += c
  }
  if (cell.length || row.length) {
    row.push(cell)
    rows.push(row)
  }
  return rows.filter((r) => r.some((c) => c.trim()))
}

const fields = {
  name: /^(software|tool|app|application|service|product|name|platform|course|course name|title)\b/i,
  url: /^(url|link|website|site|login url)\b/i,
  username: /(user ?name|^user\b|e-?mail|login id|^login\b|^account\b)/i,
  password: /(pass ?word|^pass\b|^pwd|^secret)/i,
  plan: /^(plan|subscription|licen[sc]e|tier|cost|price)\b/i,
  category: /^(category|type|group)\b/i,
  notes: /^(notes?|remarks?|comments?|description)\b/i,
} as const

export type CredentialField = keyof typeof fields

/** Maps spreadsheet headers to credential fields by name. */
export function mapHeaders(header: string[]): Partial<Record<CredentialField, number>> {
  const map: Partial<Record<CredentialField, number>> = {}
  header.forEach((h, i) => {
    for (const key of Object.keys(fields) as CredentialField[]) {
      if (map[key] === undefined && fields[key].test(h.trim())) {
        map[key] = i
        break
      }
    }
  })
  return map
}

/**
 * Spreadsheets often group rows under banner rows ("FRONTEND", "BACKEND") that
 * each repeat the header. Returns the data rows plus the banner each sat under.
 */
export function parseSections(rows: string[][]) {
  let header: string[] | null = null
  let map: ReturnType<typeof mapHeaders> = {}
  let section = ""
  const out: { cells: string[]; section: string }[] = []
  for (const r of rows) {
    const filled = r.filter((c) => c.trim())
    const m = mapHeaders(r)
    if (m.name !== undefined && m.password !== undefined) {
      header = r
      map = m
      continue
    }
    if (filled.length === 1 && r.findIndex((c) => c.trim()) <= 1) {
      section = filled[0]!.trim()
      continue
    }
    if (!header) continue
    out.push({ cells: r, section })
  }
  return { header, map, rows: out }
}

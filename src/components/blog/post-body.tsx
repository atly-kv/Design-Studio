import * as React from "react"
import { parseBlocks, parseInline } from "@/lib/md-lite"

function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((n, i) => {
        if (n.t === "b") return <strong key={i}>{n.v}</strong>
        if (n.t === "i") return <em key={i}>{n.v}</em>
        if (n.t === "a")
          return (
            <a
              key={i}
              href={n.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-primary underline underline-offset-4"
            >
              {n.v}
            </a>
          )
        return <React.Fragment key={i}>{n.v}</React.Fragment>
      })}
    </>
  )
}

/** Renders the post markdown (see lib/md-lite). No HTML is ever interpreted. */
export function PostBody({ body }: { body: string }) {
  return (
    <div className="space-y-4 text-[15px] leading-7 text-pretty">
      {parseBlocks(body).map((b, i) => {
        switch (b.t) {
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
                {b.items.map((t, j) => (
                  <li key={j}><Inline text={t} /></li>
                ))}
              </ul>
            )
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-1.5 pl-5 marker:text-muted-foreground">
                {b.items.map((t, j) => (
                  <li key={j}><Inline text={t} /></li>
                ))}
              </ol>
            )
          case "h2":
            return <h3 key={i} className="pt-3 text-xl font-semibold tracking-tight"><Inline text={b.v} /></h3>
          case "h3":
            return <h4 key={i} className="pt-2 text-base font-semibold tracking-tight"><Inline text={b.v} /></h4>
          case "quote":
            return (
              <blockquote key={i} className="border-l-2 border-brand pl-4 text-muted-foreground italic whitespace-pre-line">
                <Inline text={b.v} />
              </blockquote>
            )
          default:
            return <p key={i} className="whitespace-pre-line"><Inline text={b.v} /></p>
        }
      })}
    </div>
  )
}

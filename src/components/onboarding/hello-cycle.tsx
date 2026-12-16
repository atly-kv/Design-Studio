"use client"

import * as React from "react"

const hellos = ["¡Hola!", "Bonjour!", "Ciao!", "नमस्ते!", "こんにちは!", "Namaskaram!", "Hello!"]

/** Cycles through greetings with a soft vertical swap. */
export function HelloCycle() {
  const [i, setI] = React.useState(0)

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const id = window.setInterval(() => setI((n) => (n + 1) % hellos.length), 1800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom" aria-label="Hello">
      <span
        key={i}
        aria-hidden
        className="inline-block animate-in fade-in-0 slide-in-from-bottom-3 duration-500"
      >
        {hellos[i]}
      </span>
    </span>
  )
}

"use client"

import * as React from "react"

const TICK_MS = 15_000

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, TICK_MS)
  return () => window.clearInterval(id)
}

function getSnapshot() {
  // Round so the snapshot is stable between ticks
  return Math.floor(Date.now() / TICK_MS) * TICK_MS
}

/**
 * Current time (ms), refreshed every 15s. Returns null on the server and
 * during hydration so prerendered HTML never bakes in a stale "now".
 */
export function useNow(): number | null {
  return React.useSyncExternalStore(subscribe, getSnapshot, () => null)
}

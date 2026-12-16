export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message)
  }
}

type ApiInit = Omit<RequestInit, "body"> & { json?: unknown }

/**
 * `fetch` for `/api/*`: sends/receives JSON, surfaces the server's error
 * message, and sends people back to sign-in if their session has expired.
 */
export async function api<T = unknown>(url: string, init: ApiInit = {}): Promise<T> {
  const { json, headers, ...rest } = init
  const res = await fetch(url, {
    ...rest,
    headers: json === undefined ? headers : { "content-type": "application/json", ...headers },
    body: json === undefined ? undefined : JSON.stringify(json),
  })

  if (res.status === 401 && typeof window !== "undefined") {
    const next = window.location.pathname + window.location.search
    // A hard navigation on purpose: it drops every cached response of the old session.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`/sign-in?next=${encodeURIComponent(next)}`)
    throw new ApiError(401, "Your session ended. Sign in again.")
  }
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null
    throw new ApiError(res.status, data?.error ?? "Something went wrong. Try again.")
  }
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}

export const swrFetcher = (url: string) => api(url)

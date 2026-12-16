"use client"

import { ThemeProvider } from "next-themes"
import { SWRConfig } from "swr"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { ApiError, swrFetcher } from "@/lib/fetcher"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <SWRConfig
        value={{
          fetcher: swrFetcher,
          // Client errors (bad input, no permission) won't fix themselves.
          shouldRetryOnError: (error) => !(error instanceof ApiError && error.status < 500),
        }}
      >
        <TooltipProvider delayDuration={200}>
          {children}
          <Toaster position="bottom-right" />
        </TooltipProvider>
      </SWRConfig>
    </ThemeProvider>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Onboarding" }

export default function OnboardingPage() {
  return (
    <>
      {/* The welcome site: edge to edge. It scrolls inside the screen. */}
      <iframe
        src="https://kv-studio-welcome.vercel.app/"
        title="KV Studio welcome"
        className="block h-[calc(100svh-3.5rem)] w-full border-0 bg-card"
      />
      <div className="flex justify-center px-4 py-10">
        <Button asChild size="lg" className="h-11 rounded-full px-6">
          <Link href="/onboarding/checklist">
            Go to your checklist
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
        </Button>
      </div>
    </>
  )
}

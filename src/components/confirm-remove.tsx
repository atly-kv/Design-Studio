"use client"

import * as React from "react"
import { Trash2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

/** Trash button that asks once before removing something the team can see. */
export function ConfirmRemove({
  label,
  description,
  onConfirm,
  className,
}: {
  label: string
  description: string
  onConfirm: () => void
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={label} className={className}>
          <Trash2Icon />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64">
        <p className="text-sm font-medium">{label}?</p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        <div className="mt-3 flex justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
            Keep
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              setOpen(false)
              onConfirm()
            }}
          >
            Remove
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

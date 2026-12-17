"use client"

import * as React from "react"
import { LoaderCircleIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { platforms, skillPhases, type StudioSkill } from "@/data/skills"

type Draft = Omit<StudioSkill, "id">
const empty: Draft = { name: "", platform: "claude", kind: "Feature", phase: "Create", summary: "", designUse: "", starter: "" }

const selectCls =
  "h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"

function SkillForm({ editing, onSaved, onClose }: { editing: StudioSkill | null; onSaved: () => void; onClose: () => void }) {
  const [draft, setDraft] = React.useState<Draft>(editing ? { ...editing } : empty)
  const [saving, setSaving] = React.useState(false)
  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setDraft((d) => ({ ...d, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const body: Draft = {
      name: draft.name, platform: draft.platform, kind: draft.kind, phase: draft.phase,
      summary: draft.summary, designUse: draft.designUse, starter: draft.starter,
    }
    const res = await fetch(editing ? `/api/skills/${editing.id}` : "/api/skills", {
      method: editing ? "PATCH" : "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
    setSaving(false)
    if (!res.ok) {
      const { error } = (await res.json().catch(() => ({}))) as { error?: string }
      return toast.error(error ?? "Couldn’t save that.")
    }
    toast.success(editing ? "Skill updated" : "Skill added")
    onSaved()
    onClose()
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{editing ? `Edit ${editing.name}` : "Add a skill"}</DialogTitle>
        <DialogDescription>Shown to everyone on the Skills page.</DialogDescription>
      </DialogHeader>
      <form id="skill-form" onSubmit={submit}>
        <FieldGroup className="gap-4">
          <Field>
            <FieldLabel htmlFor="s-name">Name</FieldLabel>
            <Input id="s-name" value={draft.name} onChange={set("name")} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field>
              <FieldLabel htmlFor="s-platform">Platform</FieldLabel>
              <select id="s-platform" className={selectCls} value={draft.platform} onChange={set("platform")}>
                {Object.entries(platforms).map(([id, p]) => (
                  <option key={id} value={id}>{p.label}</option>
                ))}
              </select>
            </Field>
            <Field>
              <FieldLabel htmlFor="s-kind">Type</FieldLabel>
              <select id="s-kind" className={selectCls} value={draft.kind} onChange={set("kind")}>
                {["Skill", "Feature", "Connector"].map((k) => <option key={k}>{k}</option>)}
              </select>
            </Field>
            <Field>
              <FieldLabel htmlFor="s-phase">Phase</FieldLabel>
              <select id="s-phase" className={selectCls} value={draft.phase} onChange={set("phase")}>
                {skillPhases.map((p) => <option key={p}>{p}</option>)}
              </select>
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="s-summary">What it is (one line)</FieldLabel>
            <Input id="s-summary" value={draft.summary} onChange={set("summary")} />
          </Field>
          <Field>
            <FieldLabel htmlFor="s-use">In design work</FieldLabel>
            <Textarea id="s-use" rows={2} value={draft.designUse} onChange={set("designUse")} />
          </Field>
          <Field>
            <FieldLabel htmlFor="s-start">Starter message</FieldLabel>
            <Textarea id="s-start" rows={3} value={draft.starter} onChange={set("starter")} />
          </Field>
        </FieldGroup>
      </form>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit" form="skill-form" disabled={saving}>
          {saving ? <LoaderCircleIcon data-icon="inline-start" className="animate-spin" /> : null}
          Save
        </Button>
      </DialogFooter>
    </>
  )
}

export function SkillDialog({
  open,
  onOpenChange,
  editing,
  onSaved,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  editing: StudioSkill | null
  onSaved: () => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {open ? <SkillForm editing={editing} onSaved={onSaved} onClose={() => onOpenChange(false)} /> : null}
      </DialogContent>
    </Dialog>
  )
}

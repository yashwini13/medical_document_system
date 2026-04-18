"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { toast } from "sonner"

export interface FamilyMember {
  name: string
  initials: string
  role: string
}

interface AddFamilyMemberDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (member: FamilyMember) => void
  existingMembers: FamilyMember[]
}

const ROLES = ["Spouse", "Child", "Parent", "Sibling", "Grandparent", "Other"]

const AVATAR_COLORS = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-violet-500",
  "bg-rose-500",
  "bg-amber-500",
  "bg-cyan-500",
]

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join("")
}

export function AddFamilyMemberDialog({
  open,
  onOpenChange,
  onAdd,
  existingMembers,
}: AddFamilyMemberDialogProps) {
  const [form, setForm] = useState({ name: "", role: "Spouse", dateOfBirth: "" })
  const [loading, setLoading] = useState(false)

  const initials = getInitials(form.name)
  const colorIndex = existingMembers.length % AVATAR_COLORS.length
  const avatarColor = AVATAR_COLORS[colorIndex]

  const reset = () => setForm({ name: "", role: "Spouse", dateOfBirth: "" })

  const handleAdd = async () => {
    if (!form.name.trim()) {
      toast.error("Please enter a name")
      return
    }
    if (existingMembers.some((m) => m.name.toLowerCase() === form.name.toLowerCase())) {
      toast.error("A family member with this name already exists")
      return
    }

    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    setLoading(false)

    const newMember: FamilyMember = {
      name: form.name.trim(),
      initials: getInitials(form.name),
      role: form.role,
    }

    onAdd(newMember)
    reset()
    onOpenChange(false)
    toast.success(`${newMember.name} added to your family`, {
      description: `${newMember.role} · Switch profiles using the sidebar`,
    })
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) reset(); onOpenChange(o) }}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Add Family Member</DialogTitle>
          <p className="text-xs text-muted-foreground">
            Add a family member to manage their health documents and appointments.
          </p>
        </DialogHeader>

        <div className="flex flex-col gap-4 py-2">
          {/* Avatar preview */}
          <div className="flex items-center gap-3 rounded-lg bg-secondary p-3">
            <Avatar className="size-12">
              <AvatarFallback className={`${avatarColor} text-white text-sm font-medium`}>
                {initials || "??"}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">
                {form.name || <span className="text-muted-foreground">Enter a name below</span>}
              </p>
              <p className="text-xs text-muted-foreground">{form.role}</p>
            </div>
          </div>

          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="member-name">Full Name *</Label>
            <Input
              id="member-name"
              placeholder="e.g. Sarah Morgan"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              disabled={loading}
            />
          </div>

          {/* Relationship */}
          <div className="flex flex-col gap-1.5">
            <Label>Relationship</Label>
            <Select value={form.role} onValueChange={(v) => setForm((p) => ({ ...p, role: v }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ROLES.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date of birth (optional) */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="member-dob">
              Date of Birth <span className="text-muted-foreground font-normal">(optional)</span>
            </Label>
            <Input
              id="member-dob"
              type="date"
              value={form.dateOfBirth}
              onChange={(e) => setForm((p) => ({ ...p, dateOfBirth: e.target.value }))}
              disabled={loading}
            />
          </div>

          {/* Existing members */}
          {existingMembers.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <p className="text-xs text-muted-foreground font-medium">Current family members</p>
              <div className="flex flex-wrap gap-1.5">
                {existingMembers.map((m) => (
                  <div key={m.name} className="flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-1">
                    <Avatar className="size-4">
                      <AvatarFallback className="text-[8px] bg-primary text-primary-foreground">{m.initials}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs">{m.name}</span>
                    <span className="text-[10px] text-muted-foreground">· {m.role}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" className="w-full sm:w-auto" onClick={() => { reset(); onOpenChange(false) }} disabled={loading}>
            Cancel
          </Button>
          <Button className="w-full sm:w-auto" onClick={handleAdd} disabled={loading}>
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="size-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Adding...
              </span>
            ) : "Add Family Member"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

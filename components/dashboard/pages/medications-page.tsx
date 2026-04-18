"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Pill, Clock, RefreshCw, AlertTriangle, Plus } from "lucide-react"
import { toast } from "sonner"
import { EmptyMedications } from "@/components/dashboard/empty-states"
import type { Medication } from "@/data/profiles"



interface MedicationsPageProps {
  medications: Medication[]
}



export function MedicationsPage({ medications: initialMeds }: MedicationsPageProps) {
  const [medications, setMedications] = useState<Medication[]>(initialMeds)
  const [addOpen, setAddOpen] = useState(false)
  const [refillOpen, setRefillOpen] = useState(false)
  const [selectedMed, setSelectedMed] = useState("")
  const [form, setForm] = useState({ name: "", dosage: "", frequency: "Once daily", refillDate: "" })
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deleteMed, setDeleteMed] = useState("")  
  const refillSoon = medications.filter((m) => m.status === "refill-soon")

  const handleAddMedication = () => {
    if (!form.name || !form.dosage) { toast.error("Please fill in medication name and dosage"); return }
    const newMed: Medication = { name: form.name, dosage: form.dosage, frequency: form.frequency, refillDate: form.refillDate || "TBD", status: "active" }
    setMedications((prev) => [...prev, newMed])
    setForm({ name: "", dosage: "", frequency: "Once daily", refillDate: "" })
    setAddOpen(false)
    toast.success(`${newMed.name} added to your medications`)
  }

  const handleDeleteMedication = (name: string) => {
  setMedications((prev) => prev.filter((m) => m.name !== name))
  toast.success(`${name} removed`, {
    description: "Medication has been removed.",
  })
}

  const confirmRefill = () => {
    setMedications((prev) => prev.map((m) => m.name === selectedMed ? { ...m, status: "active" as const } : m))
    setRefillOpen(false)
    toast.success(`${selectedMed} marked as refilled`, {
  description: "Your medication status has been updated.",
})
  }
 

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold font-serif">Medications</h2>
          <p className="text-sm text-muted-foreground">{medications.length} active medication{medications.length !== 1 ? "s" : ""}</p>
        </div>
        <Button size="sm" className="gap-1.5 shrink-0" onClick={() => setAddOpen(true)}>
          <Plus className="size-3.5" />
          <span className="hidden sm:inline">Add Medication</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      {/* Refill warning banner */}
      {refillSoon.length > 0 && (
        <Card className="border-warning/30 bg-warning/5">
          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <AlertTriangle className="size-5 text-warning shrink-0 hidden sm:block" />
            <div className="flex items-start gap-3 sm:gap-0">
              <AlertTriangle className="size-5 text-warning shrink-0 sm:hidden mt-0.5" />
              <div>
                <p className="text-sm font-medium">Refill reminder</p>
                <p className="text-xs text-muted-foreground">
                  {refillSoon.map((m) => m.name).join(", ")} need{refillSoon.length === 1 ? "s" : ""} to be refilled soon.
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="sm:ml-auto shrink-0 w-full sm:w-auto"
              onClick={() => { setSelectedMed(refillSoon[0].name); setRefillOpen(true) }}
            >
              Request Refill
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Grid or empty state */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {medications.length === 0 ? (
          <EmptyMedications onAdd={() => setAddOpen(true)} />
        ) : (
          medications.map((med) => (
            <Card key={med.name} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`flex size-10 items-center justify-center rounded-xl shrink-0 ${med.status === "refill-soon" ? "bg-warning/10" : "bg-secondary"}`}>
                    <Pill className={`size-5 ${med.status === "refill-soon" ? "text-warning" : "text-primary"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm">{med.name}</span>
                      <span className="text-xs text-muted-foreground">{med.dosage}</span>
                      {med.status === "refill-soon" && (
                        <Badge className="bg-warning/10 text-warning border-warning/20 text-[10px] px-1.5 py-0">
                          <AlertTriangle className="size-3 mr-0.5" /> Refill soon
                        </Badge>
                      )}
                    </div>
                    <div className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Clock className="size-3" />{med.frequency}</span>
                      <span className="flex items-center gap-1.5"><RefreshCw className="size-3" />Refill by {med.refillDate}</span>
                    </div>
                    <div className="mt-3 flex gap-2">
  <Button
    size="sm"
    variant="outline"
    className="flex-1 text-xs h-7"
    onClick={() => {
      setSelectedMed(med.name)
      setRefillOpen(true)
    }}
  >
    Request Refill
  </Button>

  <Button
    size="sm"
    variant="ghost"
    className="text-xs h-7"
    onClick={() => toast.info(`${med.name} details coming soon`)}
  >
    Details
  </Button>

  <Button
    size="sm"
    variant="ghost"
    className="text-xs h-7 text-destructive hover:text-destructive"
    onClick={() => {
      setDeleteMed(med.name)
      setDeleteOpen(true)
    }}
  >
    Remove
  </Button>
</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Add Medication Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>Add Medication</DialogTitle></DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1.5"><Label htmlFor="med-name">Medication Name *</Label><Input id="med-name" placeholder="e.g. Aspirin" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} /></div>
            <div className="flex flex-col gap-1.5"><Label htmlFor="med-dosage">Dosage *</Label><Input id="med-dosage" placeholder="e.g. 100mg" value={form.dosage} onChange={(e) => setForm((p) => ({ ...p, dosage: e.target.value }))} /></div>
            <div className="flex flex-col gap-1.5"><Label>Frequency</Label>
              <Select value={form.frequency} onValueChange={(v) => setForm((p) => ({ ...p, frequency: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Once daily","Twice daily","Three times daily","As needed","Weekly"].map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5"><Label htmlFor="med-refill">Next Refill Date</Label><Input id="med-refill" type="date" value={form.refillDate} onChange={(e) => setForm((p) => ({ ...p, refillDate: e.target.value }))} /></div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button className="w-full sm:w-auto" onClick={handleAddMedication}>Add Medication</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Refill Confirmation Dialog */}
<Dialog open={refillOpen} onOpenChange={setRefillOpen}>
  <DialogContent className="sm:max-w-sm">
    <DialogHeader>
      <DialogTitle>Mark as Refilled</DialogTitle>
    </DialogHeader>

    <div className="py-2">
      <p className="text-sm text-muted-foreground">
        Mark{" "}
        <span className="font-medium text-foreground">
          {selectedMed}
        </span>{" "}
        as refilled?
      </p>
      <div className="mt-3 rounded-lg bg-secondary p-3 text-xs text-muted-foreground">
        This will update your medication status and reset the refill reminder.
      </div>
    </div>
    <DialogFooter className="flex-col sm:flex-row gap-2">
      <Button
        variant="outline"
        className="w-full sm:w-auto"
        onClick={() => setRefillOpen(false)}
      >
        Cancel
      </Button>
      <Button
        className="w-full sm:w-auto"
        onClick={confirmRefill}
      >
        Mark as Refilled
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

      {/* delete Medication Dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
  <DialogContent className="sm:max-w-sm">
    <DialogHeader>
      <DialogTitle>Remove Medication</DialogTitle>
    </DialogHeader>

    <p className="text-sm text-muted-foreground">
      Are you sure you want to remove{" "}
      <span className="font-medium text-foreground">
        {deleteMed}
      </span>
      ?
    </p>

    <DialogFooter className="flex-col sm:flex-row gap-2">
      <Button
        variant="outline"
        className="w-full sm:w-auto"
        onClick={() => setDeleteOpen(false)}
      >
        Cancel
      </Button>

      <Button
        variant="destructive"
        className="w-full sm:w-auto"
        onClick={() => {
          handleDeleteMedication(deleteMed)
          setDeleteOpen(false)
        }}
      >
        Remove
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

    </div>
  )
}

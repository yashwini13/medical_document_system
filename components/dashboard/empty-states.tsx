"use client"

import { FileText, CalendarDays, Pill, Activity, Plus, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

// ── No documents ───────────────────────────────────────────────────────────
export function EmptyDocuments({ onUpload }: { onUpload: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-secondary mb-4">
        <FileText className="size-8 text-muted-foreground" />
      </div>
      <h3 className="text-base font-semibold font-serif mb-1">No documents yet</h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6">
        Upload health records, lab results, and prescriptions to keep everything in one place.
      </p>
      <Button size="sm" className="gap-1.5" onClick={onUpload}>
        <Upload className="size-3.5" />
        Upload your first document
      </Button>
    </div>
  )
}

// ── No search/filter results ───────────────────────────────────────────────
export function EmptySearchResults({ query }: { query: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-xl bg-secondary mb-3">
        <FileText className="size-6 text-muted-foreground" />
      </div>
      <h3 className="text-sm font-semibold mb-1">No results for "{query}"</h3>
      <p className="text-xs text-muted-foreground">
        Try a different search term or clear your filters.
      </p>
    </div>
  )
}

// ── No appointments ────────────────────────────────────────────────────────
export function EmptyAppointments({ onSchedule }: { onSchedule: () => void }) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-secondary mb-4">
          <CalendarDays className="size-8 text-muted-foreground" />
        </div>
        <h3 className="text-base font-semibold font-serif mb-1">No appointments scheduled</h3>
        <p className="text-sm text-muted-foreground max-w-xs mb-6">
          Schedule your next checkup or specialist visit to stay on top of your health.
        </p>
        <Button size="sm" className="gap-1.5" onClick={onSchedule}>
          <Plus className="size-3.5" />
          Schedule an appointment
        </Button>
      </CardContent>
    </Card>
  )
}

// ── No appointments on selected date ──────────────────────────────────────
export function EmptyDateAppointments({ onClear }: { onClear: () => void }) {
  return (
    <Card>
      <CardContent className="py-10 flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-muted-foreground">No appointments on this date.</p>
        <Button variant="outline" size="sm" onClick={onClear}>
          Show all appointments
        </Button>
      </CardContent>
    </Card>
  )
}

// ── No medications ─────────────────────────────────────────────────────────
export function EmptyMedications({ onAdd }: { onAdd: () => void }) {
  return (
    <Card className="col-span-full">
      <CardContent className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-secondary mb-4">
          <Pill className="size-8 text-muted-foreground" />
        </div>
        <h3 className="text-base font-semibold font-serif mb-1">No medications tracked</h3>
        <p className="text-sm text-muted-foreground max-w-xs mb-6">
          Add your current medications to track dosages and get refill reminders.
        </p>
        <Button size="sm" className="gap-1.5" onClick={onAdd}>
          <Plus className="size-3.5" />
          Add a medication
        </Button>
      </CardContent>
    </Card>
  )
}

// ── No vitals ──────────────────────────────────────────────────────────────
export function EmptyVitals({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-secondary mb-4">
        <Activity className="size-8 text-muted-foreground" />
      </div>
      <h3 className="text-base font-semibold font-serif mb-1">No vitals recorded</h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6">
        Log your blood pressure, heart rate, and other metrics to track your health over time.
      </p>
      <Button size="sm" className="gap-1.5" onClick={onAdd}>
        <Plus className="size-3.5" />
        Log your first reading
      </Button>
    </div>
  )
}

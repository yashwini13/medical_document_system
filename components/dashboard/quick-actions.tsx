"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Pill, Clock, AlertTriangle, RefreshCw } from "lucide-react"
import { toast } from "sonner"
import type { Medication } from "@/data/profiles"

interface QuickActionsProps {
  medications: Medication[]
}

export function QuickActions({ medications }: QuickActionsProps) {
  const [refillOpen, setRefillOpen] = useState(false)
  const [selectedMed, setSelectedMed] = useState("")

  const confirmRefill = () => {
    setRefillOpen(false)

    toast.success(`${selectedMed} marked as refilled`, {
      description: "Your medication status has been updated.",
    })
  }

  return (
    <>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold font-serif">
            Current Medications
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-2 pt-0">
          {medications.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              No active medications.
            </p>
          ) : (
            medications.map((med) => (
              <div
                key={med.name}
                className="flex items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-accent/40"
              >
                <div
                  className={`flex size-8 items-center justify-center rounded-lg ${
                    med.status === "refill-soon"
                      ? "bg-warning/10"
                      : "bg-secondary"
                  }`}
                >
                  <Pill
                    className={`size-4 ${
                      med.status === "refill-soon"
                        ? "text-warning"
                        : "text-primary"
                    }`}
                  />
                </div>

                <div className="flex flex-1 flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {med.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {med.dosage}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {med.frequency}
                    </span>
                    <span className="flex items-center gap-1">
                      <RefreshCw className="size-3" />
                      Refill {med.refillDate}
                    </span>
                  </div>
                </div>

                {med.status === "refill-soon" ? (
                  <button
                    className="flex items-center gap-1 rounded-md bg-warning/10 border border-warning/20 text-warning text-[10px] px-1.5 py-0.5 hover:bg-warning/20 transition-colors shrink-0"
                    onClick={() => {
                      setSelectedMed(med.name)
                      setRefillOpen(true)
                    }}
                  >
                    <AlertTriangle className="size-3" />
                    Refill soon
                  </button>
                ) : null}
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Dialog open={refillOpen} onOpenChange={setRefillOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Mark as Refilled</DialogTitle>
          </DialogHeader>

          <p className="text-sm text-muted-foreground py-2">
            Mark{" "}
            <span className="font-medium text-foreground">
              {selectedMed}
            </span>{" "}
            as refilled?
          </p>

          <div className="rounded-lg bg-secondary p-3 text-xs text-muted-foreground">
            This will update your medication status and reset the refill reminder.
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setRefillOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmRefill}>
              Mark as Refilled
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Activity, Thermometer, Weight, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { toast } from "sonner"

interface VitalsPageProps {
  profileName: string
}

type VitalEntry = {
  label: string
  value: string
  unit: string
  icon: React.ElementType
  status: "normal" | "warning" | "critical"
  trend: "up" | "down" | "stable"
  lastUpdated: string
  history: string[]
}

const initialVitals: VitalEntry[] = [
  { label: "Blood Pressure", value: "118/76", unit: "mmHg", icon: Heart, status: "normal", trend: "stable", lastUpdated: "Feb 15, 2026", history: ["122/80", "120/78", "118/76"] },
  { label: "Heart Rate", value: "68", unit: "bpm", icon: Activity, status: "normal", trend: "down", lastUpdated: "Feb 15, 2026", history: ["75", "71", "68"] },
  { label: "Temperature", value: "98.4", unit: "°F", icon: Thermometer, status: "normal", trend: "stable", lastUpdated: "Feb 10, 2026", history: ["98.6", "98.5", "98.4"] },
  { label: "Weight", value: "172", unit: "lbs", icon: Weight, status: "normal", trend: "down", lastUpdated: "Feb 20, 2026", history: ["175", "173", "172"] },
]

const statusStyles: Record<string, string> = {
  normal: "bg-success/10 text-success border-success/20",
  warning: "bg-warning/10 text-warning border-warning/20",
  critical: "bg-destructive/10 text-destructive border-destructive/20",
}

export function VitalsPage({ profileName }: VitalsPageProps) {
  const [vitals, setVitals] = useState<VitalEntry[]>(initialVitals)
  const [entryOpen, setEntryOpen] = useState(false)
  const [selectedVital, setSelectedVital] = useState("Blood Pressure")
  const [newValue, setNewValue] = useState("")

  const handleManualEntry = () => {
    if (!newValue.trim()) {
      toast.error("Please enter a value")
      return
    }
    const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    setVitals((prev) =>
      prev.map((v) => {
        if (v.label !== selectedVital) return v
        const newHistory = [...v.history.slice(-2), newValue]
        // Simple trend detection
        const prev2 = parseFloat(v.history[v.history.length - 1])
        const curr = parseFloat(newValue)
        const trend: "up" | "down" | "stable" = isNaN(prev2) || isNaN(curr) || curr === prev2
          ? "stable"
          : curr > prev2 ? "up" : "down"
        return { ...v, value: newValue, lastUpdated: today, history: newHistory, trend }
      })
    )
    setEntryOpen(false)
    setNewValue("")
    toast.success(`${selectedVital} updated`, { description: `New reading: ${newValue}` })
  }

  const openEntry = (vitalLabel?: string) => {
    if (vitalLabel) setSelectedVital(vitalLabel)
    setNewValue("")
    setEntryOpen(true)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold font-serif">Vitals</h2>
        <p className="text-sm text-muted-foreground">Health metrics for {profileName}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {vitals.map((vital) => (
          <Card key={vital.label} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => openEntry(vital.label)}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-secondary">
                  <vital.icon className="size-4 text-primary" />
                </div>
                <Badge className={`text-[10px] px-1.5 py-0 ${statusStyles[vital.status]}`}>{vital.status}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{vital.label}</p>
              <div className="flex items-end gap-1 mt-0.5">
                <span className="text-2xl font-bold font-serif">{vital.value}</span>
                <span className="text-sm text-muted-foreground mb-0.5">{vital.unit}</span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                {vital.trend === "up" && <TrendingUp className="size-3 text-warning" />}
                {vital.trend === "down" && <TrendingDown className="size-3 text-success" />}
                {vital.trend === "stable" && <Minus className="size-3 text-muted-foreground" />}
                <span className="text-xs text-muted-foreground">
                  {vital.trend === "stable" ? "Stable" : vital.trend === "down" ? "Improving" : "Elevated"} · {vital.lastUpdated}
                </span>
              </div>
              <div className="mt-3 flex gap-1 items-end h-8">
                {vital.history.map((val, i) => (
                  <div key={i} className="flex-1 rounded-sm bg-primary/20" style={{ height: `${40 + i * 30}%` }} title={val} />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold font-serif">Log a Reading</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-sm text-muted-foreground">Manually enter your vitals or connect a device to track trends over time.</p>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" onClick={() => openEntry()}>+ Manual Entry</Button>
            <Button variant="outline" onClick={() => toast.info("Device connection coming soon!")}>Connect Device</Button>
          </div>
        </CardContent>
      </Card>

      {/* Manual Entry Dialog */}
      <Dialog open={entryOpen} onOpenChange={setEntryOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Log a Vital Reading</DialogTitle></DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1.5">
              <Label>Vital</Label>
              <Select value={selectedVital} onValueChange={setSelectedVital}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {vitals.map((v) => <SelectItem key={v.label} value={v.label}>{v.label} ({v.unit})</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>
                New Value{" "}
                <span className="text-muted-foreground font-normal">
                  ({vitals.find((v) => v.label === selectedVital)?.unit})
                </span>
              </Label>
              <Input
                placeholder={`e.g. ${vitals.find((v) => v.label === selectedVital)?.value}`}
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleManualEntry()}
              />
              <p className="text-xs text-muted-foreground">
                Last reading: {vitals.find((v) => v.label === selectedVital)?.value} {vitals.find((v) => v.label === selectedVital)?.unit}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEntryOpen(false)}>Cancel</Button>
            <Button onClick={handleManualEntry}>Save Reading</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

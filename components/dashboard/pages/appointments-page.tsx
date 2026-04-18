"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, MapPin, Video, Plus } from "lucide-react"
import { toast } from "sonner"
import { EmptyAppointments, EmptyDateAppointments } from "@/components/dashboard/empty-states"
import type { Appointment } from "@/data/profiles"

interface AppointmentsPageProps {
  appointments: Appointment[]
}

export function AppointmentsPage({ appointments: initialApts }: AppointmentsPageProps) {
  const [appointments, setAppointments] = useState<Appointment[]>(initialApts)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [rescheduleOpen, setRescheduleOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [targetApt, setTargetApt] = useState<Appointment | null>(null)
  const [form, setForm] = useState({ title: "", doctor: "", date: "", time: "9:00 AM", type: "in-person" as "in-person" | "virtual", location: "" })

  const appointmentDates = appointments.map((a) => a.date)
  const visible = selectedDate
    ? appointments.filter((a) => a.date.getDate() === selectedDate.getDate() && a.date.getMonth() === selectedDate.getMonth())
    : appointments

  const times = ["8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"]

  const handleSchedule = () => {
    if (!form.title || !form.doctor || !form.date) { toast.error("Please fill in all required fields"); return }
    const newApt: Appointment = { id: Date.now(), title: form.title, doctor: form.doctor, date: new Date(form.date), time: form.time, type: form.type, location: form.location || (form.type === "virtual" ? "Telehealth" : "TBD") }
    setAppointments((prev) => [...prev, newApt].sort((a, b) => a.date.getTime() - b.date.getTime()))
    setScheduleOpen(false)
    setForm({ title: "", doctor: "", date: "", time: "9:00 AM", type: "in-person", location: "" })
    toast.success(`Appointment scheduled: ${newApt.title}`, { description: `${newApt.date.toLocaleDateString("en-US", { month: "long", day: "numeric" })} at ${newApt.time}` })
  }

  const handleReschedule = () => {
    if (!targetApt || !form.date) { toast.error("Please select a new date"); return }
    setAppointments((prev) => prev.map((a) => a.id === targetApt.id ? { ...a, date: new Date(form.date), time: form.time } : a))
    setRescheduleOpen(false); setTargetApt(null)
    toast.success(`${targetApt.title} rescheduled`)
  }

  const handleCancel = () => {
    if (!targetApt) return
    setAppointments((prev) => prev.filter((a) => a.id !== targetApt.id))
    setCancelOpen(false); toast.success(`${targetApt.title} cancelled`); setTargetApt(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold font-serif">Appointments</h2>
          <p className="text-sm text-muted-foreground">{appointments.length} upcoming appointment{appointments.length !== 1 ? "s" : ""}</p>
        </div>
        <Button size="sm" className="gap-1.5 shrink-0" onClick={() => setScheduleOpen(true)}>
          <Plus className="size-3.5" />
          <span className="hidden sm:inline">Schedule</span>
          <span className="sm:hidden">New</span>
        </Button>
      </div>

      {appointments.length === 0 ? (
        <EmptyAppointments onSchedule={() => setScheduleOpen(true)} />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold font-serif">Calendar</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 flex justify-center overflow-x-auto">
              <Calendar
                mode="single" selected={selectedDate} onSelect={setSelectedDate}
                modifiers={{ appointment: appointmentDates }}
                modifiersClassNames={{ appointment: "relative after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:size-1 after:rounded-full after:bg-primary" }}
                className="rounded-lg border-0 p-0"
              />
            </CardContent>
            {selectedDate && (
              <div className="px-6 pb-4">
                <Button variant="outline" size="sm" className="w-full" onClick={() => setSelectedDate(undefined)}>Show all appointments</Button>
              </div>
            )}
          </Card>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {selectedDate ? selectedDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : "All Upcoming"}
            </h3>
            {visible.length === 0 ? (
              <EmptyDateAppointments onClear={() => setSelectedDate(undefined)} />
            ) : (
              visible.map((apt) => (
                <Card key={apt.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex flex-col gap-1.5 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium">{apt.title}</span>
                          <Badge variant={apt.type === "virtual" ? "secondary" : "outline"} className="text-[10px] px-1.5 py-0">
                            {apt.type === "virtual" ? <Video className="size-3 mr-0.5" /> : <MapPin className="size-3 mr-0.5" />}
                            {apt.type}
                          </Badge>
                        </div>
                        <span className="text-sm text-muted-foreground">{apt.doctor}</span>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Clock className="size-3" />{apt.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {apt.time}</span>
                          <span className="flex items-center gap-1"><MapPin className="size-3" />{apt.location}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <Button size="sm" variant="outline" className="flex-1 sm:flex-none" onClick={() => { setTargetApt(apt); setForm((p) => ({ ...p, time: apt.time })); setRescheduleOpen(true) }}>Reschedule</Button>
                        <Button size="sm" variant="ghost" className="flex-1 sm:flex-none text-destructive hover:text-destructive" onClick={() => { setTargetApt(apt); setCancelOpen(true) }}>Cancel</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      )}

      {/* Schedule Dialog */}
      <Dialog open={scheduleOpen} onOpenChange={setScheduleOpen}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>Schedule Appointment</DialogTitle></DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1.5"><Label>Appointment Type *</Label><Input placeholder="e.g. Annual Checkup" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} /></div>
            <div className="flex flex-col gap-1.5"><Label>Doctor / Provider *</Label><Input placeholder="e.g. Dr. Rebecca Chen" value={form.doctor} onChange={(e) => setForm((p) => ({ ...p, doctor: e.target.value }))} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5"><Label>Date *</Label><Input type="date" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} /></div>
              <div className="flex flex-col gap-1.5"><Label>Time</Label>
                <Select value={form.time} onValueChange={(v) => setForm((p) => ({ ...p, time: v }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{times.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select>
              </div>
            </div>
            <div className="flex flex-col gap-1.5"><Label>Type</Label>
              <Select value={form.type} onValueChange={(v) => setForm((p) => ({ ...p, type: v as "in-person" | "virtual" }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="in-person">In-Person</SelectItem><SelectItem value="virtual">Virtual / Telehealth</SelectItem></SelectContent></Select>
            </div>
            <div className="flex flex-col gap-1.5"><Label>Location</Label><Input placeholder={form.type === "virtual" ? "Telehealth" : "Clinic name"} value={form.location} onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))} /></div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => setScheduleOpen(false)}>Cancel</Button>
            <Button className="w-full sm:w-auto" onClick={handleSchedule}>Schedule Appointment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reschedule Dialog */}
      <Dialog open={rescheduleOpen} onOpenChange={setRescheduleOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Reschedule: {targetApt?.title}</DialogTitle></DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1.5"><Label>New Date *</Label><Input type="date" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} /></div>
            <div className="flex flex-col gap-1.5"><Label>New Time</Label>
              <Select value={form.time} onValueChange={(v) => setForm((p) => ({ ...p, time: v }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{times.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select>
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => setRescheduleOpen(false)}>Cancel</Button>
            <Button className="w-full sm:w-auto" onClick={handleReschedule}>Confirm Reschedule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Dialog */}
      <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Cancel Appointment?</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground py-2">Are you sure you want to cancel <span className="font-medium text-foreground">{targetApt?.title}</span> with {targetApt?.doctor}?</p>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => setCancelOpen(false)}>Keep Appointment</Button>
            <Button variant="destructive" className="w-full sm:w-auto" onClick={handleCancel}>Yes, Cancel</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

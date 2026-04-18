"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Video } from "lucide-react"
import type { Appointment } from "@/data/profiles"

interface AppointmentCalendarProps {
  appointments: Appointment[]
}

export function AppointmentCalendar({ appointments }: AppointmentCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    appointments[0]?.date ?? new Date(2026, 2, 2)
  )

  const appointmentDates = appointments.map((a) => a.date)

  const visibleAppointments = appointments.filter((a) => {
    if (!selectedDate) return true
    return (
      a.date.getDate() === selectedDate.getDate() &&
      a.date.getMonth() === selectedDate.getMonth()
    )
  })

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold font-serif">Appointments</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pt-0">
        <div className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            modifiers={{ appointment: appointmentDates }}
            modifiersClassNames={{
              appointment:
                "relative after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:size-1 after:rounded-full after:bg-primary",
            }}
            className="rounded-lg border-0 p-0"
          />
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {selectedDate
              ? selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })
              : "Upcoming"}
          </h4>
          {visibleAppointments.length > 0 ? (
            visibleAppointments.map((apt) => (
              <div
                key={apt.id}
                className="flex flex-col gap-1.5 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{apt.title}</span>
                  <Badge
                    variant={apt.type === "virtual" ? "secondary" : "outline"}
                    className="text-[10px] px-1.5 py-0"
                  >
                    {apt.type === "virtual" ? (
                      <Video className="size-3 mr-0.5" />
                    ) : (
                      <MapPin className="size-3 mr-0.5" />
                    )}
                    {apt.type}
                  </Badge>
                </div>
                <span className="text-xs text-muted-foreground">{apt.doctor}</span>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" />
                    {apt.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3" />
                    {apt.location}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground py-4 text-center">
              No appointments on this date
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

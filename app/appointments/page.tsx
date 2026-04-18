"use client"

import { Shell } from "@/components/dashboard/shell"
import { AppointmentsPage } from "@/components/dashboard/pages/appointments-page"
import { useProfile } from "@/app/context/ProfileContext"
import { appointmentsByProfile } from "@/data/profiles"

export default function AppointmentsRoute() {
  const { activeProfile } = useProfile()
  const appointments = appointmentsByProfile[activeProfile] ?? []

  return (
    <Shell activeNav="Appointments">
      <AppointmentsPage appointments={appointments} />
    </Shell>
  )
}

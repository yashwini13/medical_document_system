"use client"

import { Shell } from "@/components/dashboard/shell"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { DocumentList } from "@/components/dashboard/document-list"
import { AppointmentCalendar } from "@/components/dashboard/appointment-calendar"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { useProfile } from "@/app/context/ProfileContext"
import {
  statsByProfile,
  documentsByProfile,
  appointmentsByProfile,
  medicationsByProfile,
  activityByProfile,
} from "@/data/profiles"

// Empty fallbacks for new family members who have no data yet
const emptyStats = {
  totalDocs: 0,
  upcomingAppointments: 0,
  nextAppointment: "None",
  //insuranceStatus: "Pending",
  //insuranceRenews: "TBD",
  actionsNeeded: 0,
}

export default function DashboardPage() {
  const { activeProfile } = useProfile()

  const stats        = statsByProfile[activeProfile]        ?? emptyStats
  const documents    = documentsByProfile[activeProfile]    ?? []
  const appointments = appointmentsByProfile[activeProfile] ?? []
  const medications  = medicationsByProfile[activeProfile]  ?? []
  const activities   = activityByProfile[activeProfile]     ?? []

  return (
    <Shell activeNav="Dashboard">
      <div className="flex flex-col gap-4 lg:gap-6">
        <StatsCards stats={stats} />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
          <div className="flex flex-col gap-4 lg:col-span-2 lg:gap-6">
            <DocumentList documents={documents} profileName="" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
              <QuickActions medications={medications} />
              <RecentActivity activities={activities} />
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:gap-6">
            <AppointmentCalendar appointments={appointments} />
          </div>
        </div>
      </div>
    </Shell>
  )
}

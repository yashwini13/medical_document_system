"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/dashboard/app-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { useProfile } from "@/app/context/ProfileContext"

interface ShellProps {
  children: React.ReactNode
  activeNav: string
}

export function Shell({ children, activeNav }: ShellProps) {
  const { activeProfile, members } = useProfile()
  // Safely get the current profile — works for both original and newly added members
  const profile = members[activeProfile] ?? { name: "User", initials: "U", role: "Member" }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <DashboardHeader profileName={profile.name} activeNav={activeNav} />
        <div className="flex-1 overflow-auto p-4 lg:p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

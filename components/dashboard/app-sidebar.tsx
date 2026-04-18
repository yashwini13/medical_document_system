"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  FileText, CalendarDays, LayoutDashboard, Shield,
  Pill, HeartPulse, ChevronDown, Plus, LogOut, UserCog,
} from "lucide-react"
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup,
  SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator,
} from "@/components/ui/sidebar"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useProfile } from "@/app/context/ProfileContext"
import { AddFamilyMemberDialog } from "@/components/dashboard/add-family-member-dialog"
import { AuthDialog } from "@/components/dashboard/auth-dialog"
import type { FamilyMember } from "@/components/dashboard/add-family-member-dialog"

const mainNav = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/" },
  { title: "Documents", icon: FileText, href: "/documents" },
  { title: "Appointments", icon: CalendarDays, href: "/appointments" },
  { title: "Medications", icon: Pill, href: "/medications" },

]

export function AppSidebar() {
  const pathname = usePathname()
  const { activeProfile, setActiveProfile, members, addMember } = useProfile()

  const [addMemberOpen, setAddMemberOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  const handleAddMember = (member: FamilyMember) => {
    addMember(member)
    setActiveProfile(members.length) // switch to new member
  }

  return (
    <>
      <Sidebar collapsible="icon">
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary">
              <HeartPulse className="size-4 text-sidebar-primary-foreground" />
            </div>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="text-sm font-semibold text-sidebar-foreground font-serif">HealthVault</span>
              <span className="text-xs text-sidebar-foreground/60">Document Manager</span>
            </div>
          </div>
        </SidebarHeader>

        <SidebarSeparator />

        {/* Profile Switcher */}
        <SidebarGroup>
          <SidebarGroupLabel>Profile</SidebarGroupLabel>
          <SidebarGroupContent>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex w-full items-center gap-3 rounded-lg bg-sidebar-accent/50 p-2.5 text-left transition-colors hover:bg-sidebar-accent group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-2">
                  <Avatar className="size-8 shrink-0 border border-sidebar-border">
                    <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-xs font-medium">
                      {members[activeProfile]?.initials ?? "??"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-1 flex-col group-data-[collapsible=icon]:hidden">
                    <span className="text-sm font-medium text-sidebar-foreground">
                      {members[activeProfile]?.name ?? "Select profile"}
                    </span>
                    <span className="text-xs text-sidebar-foreground/60">
                      {members[activeProfile]?.role ?? ""}
                    </span>
                  </div>
                  <ChevronDown className="size-4 text-sidebar-foreground/40 group-data-[collapsible=icon]:hidden" />
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="start" className="w-56">
                {members.map((member, index) => (
                  <DropdownMenuItem
                    key={`${member.name}-${index}`}
                    onClick={() => setActiveProfile(index)}
                    className="gap-3"
                  >
                    <Avatar className="size-7">
                      <AvatarFallback className={`text-xs ${index === activeProfile ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{member.name}</span>
                      <span className="text-xs text-muted-foreground">{member.role}</span>
                    </div>
                    {index === activeProfile && (
                      <span className="ml-auto text-[10px] text-primary font-medium">Active</span>
                    )}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-3 cursor-pointer" onClick={() => setAddMemberOpen(true)}>
                  <div className="flex size-7 items-center justify-center rounded-full border border-dashed border-muted-foreground/40">
                    <Plus className="size-3.5 text-muted-foreground" />
                  </div>
                  <span className="text-sm">Add family member</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Navigation */}
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.title}>
                    <Link href={item.href}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        {/* Footer */}
        <SidebarFooter className="p-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex w-full items-center gap-3 rounded-lg p-2 transition-colors hover:bg-sidebar-accent group-data-[collapsible=icon]:justify-center">
                <Avatar className="size-8 shrink-0">
                  <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground text-xs font-medium">
                    {members[activeProfile]?.initials ?? "??"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-1 flex-col text-left group-data-[collapsible=icon]:hidden">
                  <span className="text-xs font-medium text-sidebar-foreground">
                    {members[activeProfile]?.name ?? "User"}
                  </span>
                  <span className="text-[11px] text-sidebar-foreground/50">
                    {(members[activeProfile]?.name ?? "user").toLowerCase().replace(" ", "")}@example.com
                  </span>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" side="top" className="w-48">
              <DropdownMenuItem onClick={() => setAuthOpen(true)}>
                <UserCog className="size-4" />
                Account Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => setAuthOpen(true)}
              >
                <LogOut className="size-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>

      <AddFamilyMemberDialog
        open={addMemberOpen}
        onOpenChange={setAddMemberOpen}
        onAdd={handleAddMember}
        existingMembers={members}
      />

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  )
}

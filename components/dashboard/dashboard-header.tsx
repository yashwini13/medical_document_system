"use client"

import { useState, useEffect } from "react"
import { Bell, Search, X, FileText, CalendarDays, Pill, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { DarkModeToggle } from "@/components/dashboard/dark-mode-toggle"
import { useProfile } from "@/app/context/ProfileContext"
import {
  documentsByProfile, appointmentsByProfile,
  medicationsByProfile, profiles,
} from "@/data/profiles"

interface Notification {
  id: number
  icon: React.ElementType
  title: string
  description: string
  time: string
  read: boolean
}

interface DashboardHeaderProps {
  profileName: string
  activeNav?: string
}

export function DashboardHeader({ profileName, activeNav = "Dashboard" }: DashboardHeaderProps) {
  const { activeProfile } = useProfile()
  const firstName = profileName.split(" ")[0]
  const isHome = activeNav === "Dashboard"

  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, icon: FileText, title: "New blood work results", description: "LabCorp synced your latest results", time: "2 hours ago", read: false },
    { id: 2, icon: CalendarDays, title: "Appointment tomorrow", description: "Annual Checkup at 9:00 AM", time: "5 hours ago", read: false },
    { id: 3, icon: Pill, title: "Refill reminder", description: "Metformin is due for refill soon", time: "1 day ago", read: false },
  ])

  const unreadCount = notifications.filter((n) => !n.read).length
  const markAllRead = () => setNotifications((p) => p.map((n) => ({ ...n, read: true })))
  const markRead = (id: number) => setNotifications((p) => p.map((n) => n.id === id ? { ...n, read: true } : n))

  const searchResults = searchQuery.trim().length < 2 ? [] : (() => {
    const q = searchQuery.toLowerCase()
    const results: { type: string; label: string; sub: string }[] = []
    ;(documentsByProfile[activeProfile] ?? []).forEach((d) => {
      if (d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q) || d.provider.toLowerCase().includes(q))
        results.push({ type: "Document", label: d.name, sub: `${d.category} · ${d.provider}` })
    })
    ;(appointmentsByProfile[activeProfile] ?? []).forEach((a) => {
      if (a.title.toLowerCase().includes(q) || a.doctor.toLowerCase().includes(q))
        results.push({ type: "Appointment", label: a.title, sub: `${a.doctor} · ${a.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}` })
    })
    ;(medicationsByProfile[activeProfile] ?? []).forEach((m) => {
      if (m.name.toLowerCase().includes(q))
        results.push({ type: "Medication", label: m.name, sub: `${m.dosage} · ${m.frequency}` })
    })
    return results.slice(0, 8)
  })()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  return (
    <>
      <header className="flex items-center gap-2 sm:gap-3 border-b border-border bg-card px-3 py-3 lg:px-6 sticky top-0 z-10">
        <SidebarTrigger />
        <Separator orientation="vertical" className="h-5 hidden sm:block" />

        <div className="flex flex-1 items-center justify-between gap-2 min-w-0">
          {/* Title */}
          <div className="flex flex-col min-w-0">
            <h1 className="text-base sm:text-lg font-semibold text-foreground font-serif truncate">
              {isHome ? `Welcome back, ${firstName}` : activeNav}
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              {isHome ? "Here's your health overview for today" : `Viewing ${activeNav.toLowerCase()} for ${firstName}`}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Search — button on md+, icon on mobile */}
            <button
              className="hidden md:flex items-center gap-2 h-8 px-3 rounded-md border border-input bg-background text-sm text-muted-foreground hover:text-foreground hover:border-ring transition-colors w-44 lg:w-52"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="size-3.5 shrink-0" />
              <span className="flex-1 text-left truncate">Search...</span>
              <kbd className="text-[10px] bg-muted px-1 rounded hidden lg:inline">⌘K</kbd>
            </button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 md:hidden"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search className="size-4" />
            </Button>

            {/* Dark mode toggle */}
            <DarkModeToggle />

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative size-8" aria-label="Notifications">
                  <Bell className="size-4" />
                  {unreadCount > 0 && (
                    <Badge className="absolute -top-0.5 -right-0.5 size-4 rounded-full p-0 text-[10px] flex items-center justify-center">
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72 sm:w-80 p-0">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                  <span className="text-sm font-semibold">Notifications</span>
                  {unreadCount > 0 && (
                    <button className="text-xs text-primary hover:underline flex items-center gap-1" onClick={markAllRead}>
                      <Check className="size-3" /> Mark all read
                    </button>
                  )}
                </div>
                <div className="flex flex-col max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      className={`flex items-start gap-3 px-4 py-3 text-left hover:bg-accent/40 transition-colors border-b last:border-b-0 ${!n.read ? "bg-primary/5" : ""}`}
                      onClick={() => markRead(n.id)}
                    >
                      <div className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${!n.read ? "bg-primary/10" : "bg-secondary"}`}>
                        <n.icon className={`size-4 ${!n.read ? "text-primary" : "text-muted-foreground"}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium leading-tight truncate">{n.title}</p>
                          {!n.read && <span className="size-1.5 rounded-full bg-primary shrink-0" />}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">{n.description}</p>
                        <p className="text-xs text-muted-foreground/70 mt-1">{n.time}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <DropdownMenuSeparator />
                <div className="px-4 py-2">
                  <button className="text-xs text-primary hover:underline w-full text-center">
                    View all notifications
                  </button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Global Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={(o) => { setSearchOpen(o); if (!o) setSearchQuery("") }}>
        <DialogContent className="sm:max-w-lg p-0 gap-0">
          <div className="flex items-center gap-2 px-4 py-3 border-b">
            <Search className="size-4 text-muted-foreground shrink-0" />
            <Input
              autoFocus
              placeholder="Search documents, appointments, medications..."
              className="border-0 shadow-none focus-visible:ring-0 h-auto py-0 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {searchQuery.length < 2 ? (
              <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                Type at least 2 characters to search
              </div>
            ) : searchResults.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                No results for "{searchQuery}"
              </div>
            ) : (
              <div className="flex flex-col py-2">
                {searchResults.map((r, i) => (
                  <button
                    key={i}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-accent/40 transition-colors text-left"
                    onClick={() => { setSearchOpen(false); setSearchQuery("") }}
                  >
                    <Badge variant="secondary" className="text-[10px] shrink-0 w-20 justify-center">{r.type}</Badge>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium truncate">{r.label}</span>
                      <span className="text-xs text-muted-foreground truncate">{r.sub}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="border-t px-4 py-2 text-xs text-muted-foreground">
            Searching for: <span className="font-medium">{profiles[activeProfile]?.name ?? "User"}</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

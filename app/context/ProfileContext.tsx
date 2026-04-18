"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { profiles as defaultProfiles } from "@/data/profiles"

export interface ProfileMember {
  name: string
  initials: string
  role: string
}

type ProfileContextType = {
  activeProfile: number
  setActiveProfile: (index: number) => void
  members: ProfileMember[]
  addMember: (member: ProfileMember) => void
}

const ProfileContext = createContext<ProfileContextType | null>(null)

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [activeProfile, setActiveProfile] = useState(0)
  const [members, setMembers] = useState<ProfileMember[]>(defaultProfiles)

  useEffect(() => {
    const savedIndex = localStorage.getItem("activeProfile")
    const savedMembers = localStorage.getItem("familyMembers")
    if (savedIndex !== null) setActiveProfile(Number(savedIndex))
    if (savedMembers) {
      try { setMembers(JSON.parse(savedMembers)) } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("activeProfile", String(activeProfile))
  }, [activeProfile])

  useEffect(() => {
    localStorage.setItem("familyMembers", JSON.stringify(members))
  }, [members])

  const addMember = (member: ProfileMember) => {
    setMembers((prev) => [...prev, member])
  }

  return (
    <ProfileContext.Provider value={{ activeProfile, setActiveProfile, members, addMember }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const context = useContext(ProfileContext)
  if (!context) throw new Error("useProfile must be used inside <ProfileProvider>")
  return context
}

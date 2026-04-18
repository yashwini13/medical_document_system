"use client"

import { Shell } from "@/components/dashboard/shell"
import { VitalsPage } from "@/components/dashboard/pages/vitals-page"
import { useProfile } from "@/app/context/ProfileContext"
import { profiles } from "@/data/profiles"

export default function VitalsRoute() {
  const { activeProfile } = useProfile()
  const profile = profiles[activeProfile]

  return (
    <Shell activeNav="Vitals">
      <VitalsPage profileName={profile.name} />
    </Shell>
  )
}

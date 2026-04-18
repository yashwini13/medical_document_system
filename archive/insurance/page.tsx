"use client"

import { Shell } from "@/components/dashboard/shell"
import { InsurancePage } from "@/components/dashboard/pages/insurance-page"
import { useProfile } from "@/app/context/ProfileContext"
import { profiles, statsByProfile } from "@/data/profiles"

export default function InsuranceRoute() {
  const { activeProfile } = useProfile()
  const profile = profiles[activeProfile]
  const stats = statsByProfile[activeProfile]

  return (
    <Shell activeNav="Insurance">
      <InsurancePage stats={stats} profileName={profile.name} />
    </Shell>
  )
}

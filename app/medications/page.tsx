"use client"

import { Shell } from "@/components/dashboard/shell"
import { MedicationsPage } from "@/components/dashboard/pages/medications-page"
import { useProfile } from "@/app/context/ProfileContext"
import { medicationsByProfile } from "@/data/profiles"

export default function MedicationsRoute() {
  const { activeProfile } = useProfile()
  const medications = medicationsByProfile[activeProfile] ?? []

  return (
    <Shell activeNav="Medications">
      <MedicationsPage medications={medications} />
    </Shell>
  )
}

"use client"

import { Shell } from "@/components/dashboard/shell"
import { DocumentList } from "@/components/dashboard/document-list"
import { useProfile } from "@/app/context/ProfileContext"
import { documentsByProfile } from "@/data/profiles"

export default function DocumentsPage() {
  const { activeProfile, members } = useProfile()
  const profile = members[activeProfile]
  const documents = documentsByProfile[activeProfile] ?? []

  return (
    <Shell activeNav="Documents">
      <DocumentList documents={documents} profileName={profile?.name ?? ""} fullPage />
    </Shell>
  )
}

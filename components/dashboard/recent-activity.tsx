"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileUp, CalendarCheck, FileCheck, Stethoscope } from "lucide-react"
import type { Activity } from "@/data/profiles"

const iconMap: Record<string, React.ElementType> = {
  FileUp, CalendarCheck, FileCheck, Stethoscope,
}

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold font-serif">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-col">
          {activities.map((activity, index) => {
            const Icon = iconMap[activity.iconName] ?? FileUp
            return (
              <div
                key={activity.title}
                className="flex items-start gap-3 py-3"
                style={{
                  borderBottom: index < activities.length - 1 ? "1px solid var(--border)" : "none",
                }}
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary">
                  <Icon className="size-4 text-primary" />
                </div>
                <div className="flex flex-1 flex-col gap-0.5 min-w-0">
                  <span className="text-sm font-medium text-foreground">{activity.title}</span>
                  <span className="text-xs text-muted-foreground">{activity.description}</span>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
                  {activity.time}
                </span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

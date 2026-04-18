"use client"

import { FileText, CalendarDays, Shield, TrendingUp, AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { Stats } from "@/data/profiles"

interface StatsCardsProps {
  stats: Stats
}

export function StatsCards({ stats }: StatsCardsProps) {
  const items = [
    {
      label: "Total Documents",
      value: String(stats.totalDocs),
      change: "+3 this month",
      icon: FileText,
      trend: "up" as const,
    },
    {
      label: "Upcoming Appointments",
      value: String(stats.upcomingAppointments),
      change: `Next: ${stats.nextAppointment}`,
      icon: CalendarDays,
      trend: "neutral" as const,
    },
    // {
    //   label: "Insurance Status",
    //   value: stats.insuranceStatus,
    //   change: `Renews ${stats.insuranceRenews}`,
    //   icon: Shield,
    //   trend: "up" as const,
    // },
    {
      label: "Action Needed",
      value: String(stats.actionsNeeded),
      change: "Review new results",
      icon: AlertCircle,
      trend: "attention" as const,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((stat) => (
        <Card key={stat.label} className="overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">{stat.label}</span>
                <span className="text-2xl font-bold text-foreground font-serif">{stat.value}</span>
              </div>
              <div
                className={`flex size-10 items-center justify-center rounded-xl ${
                  stat.trend === "attention"
                    ? "bg-warning/10 text-warning"
                    : stat.trend === "up"
                      ? "bg-success/10 text-success"
                      : "bg-primary/10 text-primary"
                }`}
              >
                <stat.icon className="size-5" />
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1">
              {stat.trend === "up" && <TrendingUp className="size-3 text-success" />}
              {stat.trend === "attention" && <AlertCircle className="size-3 text-warning" />}
              <span
                className={`text-xs ${
                  stat.trend === "attention"
                    ? "text-warning"
                    : stat.trend === "up"
                      ? "text-success"
                      : "text-muted-foreground"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

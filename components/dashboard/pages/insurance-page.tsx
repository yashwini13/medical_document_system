"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, CheckCircle, Phone, FileText, AlertCircle } from "lucide-react"
import type { Stats } from "@/data/profiles"

interface InsurancePageProps {
  stats: Stats
  profileName: string
}

export function InsurancePage({ stats, profileName }: InsurancePageProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold font-serif">Insurance</h2>
        <p className="text-sm text-muted-foreground">Coverage details for {profileName}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Status Card */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="flex size-12 items-center justify-center rounded-xl bg-success/10">
                <Shield className="size-6 text-success" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold font-serif">BlueCross BlueShield PPO</h3>
                  <Badge className="bg-success/10 text-success border-success/20">
                    <CheckCircle className="size-3 mr-1" />
                    {stats.insuranceStatus}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Member ID: BCB-{profileName.slice(0, 2).toUpperCase()}4821-09</p>
                <p className="text-sm text-muted-foreground">Renews: {stats.insuranceRenews}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              {[
                { label: "Deductible", value: "$1,200", sub: "$450 met" },
                { label: "Out-of-Pocket Max", value: "$4,000", sub: "$890 met" },
                { label: "Copay", value: "$25", sub: "Primary care" },
              ].map((item) => (
                <div key={item.label} className="rounded-lg bg-secondary p-3">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-lg font-semibold font-serif mt-0.5">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.sub}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold font-serif">Contact</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 pt-0">
            <Button variant="outline" className="gap-2 justify-start">
              <Phone className="size-4" />
              1-800-555-0199
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <FileText className="size-4" />
              View EOB Documents
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <Shield className="size-4" />
              Find In-Network Provider
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Coverage Details */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold font-serif">Coverage Details</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { service: "Primary Care Visit", covered: true, detail: "$25 copay" },
              { service: "Specialist Visit", covered: true, detail: "$50 copay" },
              { service: "Emergency Room", covered: true, detail: "$250 copay" },
              { service: "Lab Work", covered: true, detail: "80% after deductible" },
              { service: "Imaging / X-Ray", covered: true, detail: "80% after deductible" },
              { service: "Mental Health", covered: true, detail: "$25 copay" },
              { service: "Dental", covered: false, detail: "Not included" },
              { service: "Vision", covered: false, detail: "Not included" },
              { service: "Prescription (Generic)", covered: true, detail: "$10 copay" },
            ].map((item) => (
              <div key={item.service} className="flex items-center gap-3 rounded-lg p-3 border border-border">
                {item.covered ? (
                  <CheckCircle className="size-4 text-success shrink-0" />
                ) : (
                  <AlertCircle className="size-4 text-muted-foreground shrink-0" />
                )}
                <div>
                  <p className="text-sm font-medium">{item.service}</p>
                  <p className="text-xs text-muted-foreground">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

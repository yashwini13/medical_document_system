"use client"

import { useEffect } from "react"
import { AlertTriangle, RefreshCw, WifiOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

// ── Inline error card (drop inside any section) ────────────────────────────
export function ErrorCard({
  message = "Something went wrong loading this section.",
  onRetry,
}: {
  message?: string
  onRetry?: () => void
}) {
  return (
    <Card className="border-destructive/30 bg-destructive/5">
      <CardContent className="flex items-center gap-4 p-4">
        <div className="flex size-9 items-center justify-center rounded-lg bg-destructive/10 shrink-0">
          <AlertTriangle className="size-4 text-destructive" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-destructive">Failed to load</p>
          <p className="text-xs text-muted-foreground">{message}</p>
        </div>
        {onRetry && (
          <Button size="sm" variant="outline" className="shrink-0 gap-1.5" onClick={onRetry}>
            <RefreshCw className="size-3.5" />
            Retry
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

// ── Offline banner ─────────────────────────────────────────────────────────
export function OfflineBanner({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-warning/30 bg-warning/5 px-4 py-3">
      <WifiOff className="size-4 text-warning shrink-0" />
      <p className="text-sm flex-1">You appear to be offline. Some features may not work.</p>
      {onRetry && (
        <Button size="sm" variant="outline" className="shrink-0 gap-1.5" onClick={onRetry}>
          <RefreshCw className="size-3.5" />
          Retry
        </Button>
      )}
    </div>
  )
}

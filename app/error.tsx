"use client"

import { useEffect } from "react"
import { AlertTriangle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center gap-6">
      <div className="flex size-20 items-center justify-center rounded-2xl bg-destructive/10">
        <AlertTriangle className="size-10 text-destructive" />
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold font-serif">Something went wrong</h2>
        <p className="text-sm text-muted-foreground max-w-sm">
          An unexpected error occurred. Your data is safe — try refreshing the page.
        </p>
        {error?.digest && (
          <p className="text-xs text-muted-foreground font-mono mt-1 bg-muted px-2 py-1 rounded">
            Error: {error.digest}
          </p>
        )}
      </div>
      <Button onClick={reset} className="gap-2">
        <RefreshCw className="size-4" />
        Try again
      </Button>
    </div>
  )
}

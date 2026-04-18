"use client"

import { useState } from "react"
import { Eye, EyeOff, Mail, Lock, Chrome, HeartPulse } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { toast } from "sonner"

type Mode = "signin" | "signup" | "forgot"

interface AuthDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultMode?: Mode
}
const validatePassword = (password: string) => {
  return {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };
};

const isPasswordValid = (password: string) => {
  const rules = validatePassword(password);
  return Object.values(rules).every(Boolean);
};

export function AuthDialog({ open, onOpenChange, defaultMode = "signin" }: AuthDialogProps) {
  const [mode, setMode] = useState<Mode>(defaultMode)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: "", password: "", name: "", confirmPassword: "" })

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [key]: e.target.value }))

  const reset = () => {
    setForm({ email: "", password: "", name: "", confirmPassword: "" })
    setShowPassword(false)
    setLoading(false)
  }

  const handleClose = (o: boolean) => {
    if (!o) reset()
    onOpenChange(o)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (mode === "signup" && form.password !== form.confirmPassword) {
      toast.error("Passwords don't match")
      return
    }
    if (mode === "signup") {
  if (!isPasswordValid(form.password)) {
    toast.error("Password must meet all requirements")
    return;
  }
}

    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)

    if (mode === "forgot") {
      toast.success("Reset link sent!", { description: `Check ${form.email} for a reset link.` })
      setMode("signin")
      return
    }

    toast.success(mode === "signin" ? "Welcome back!" : "Account created!")
    handleClose(false)
    // In real app: handle session, redirect
  }

  const handleGoogle = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    toast.success("Signed in with Google!")
    handleClose(false)
  }

  const title = { signin: "Sign In", signup: "Create Account", forgot: "Reset Password" }[mode]

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <div className="flex size-7 items-center justify-center rounded-lg bg-primary">
              <HeartPulse className="size-3.5 text-primary-foreground" />
            </div>
            <DialogTitle>{title}</DialogTitle>
          </div>
          <p className="text-xs text-muted-foreground">
            {mode === "signin" && "Sign in to access your health dashboard"}
            {mode === "signup" && "Get started with HealthVault for free"}
            {mode === "forgot" && "We'll email you a link to reset your password"}
          </p>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          {/* Google */}
          {mode !== "forgot" && (
            <>
              <Button variant="outline" className="w-full gap-2" onClick={handleGoogle} disabled={loading}>
                <Chrome className="size-4" />
                Continue with Google
              </Button>
              <div className="flex items-center gap-3">
                <Separator className="flex-1" />
                <span className="text-xs text-muted-foreground">or</span>
                <Separator className="flex-1" />
              </div>
            </>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            {mode === "signup" && (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="dialog-name">Full Name</Label>
                <Input id="dialog-name" placeholder="Alex Morgan" value={form.name} onChange={set("name")} required disabled={loading} />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="dialog-email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                <Input id="dialog-email" type="email" placeholder="alex@example.com" className="pl-8" value={form.email} onChange={set("email")} required disabled={loading} />
              </div>
            </div>

            {mode !== "forgot" && (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="dialog-password">Password</Label>
                  {mode === "signin" && (
                    <button type="button" className="text-xs text-primary hover:underline" onClick={() => setMode("forgot")}>
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                  <Input
                    id="dialog-password"
                    type={showPassword ? "text" : "password"}
                    placeholder={mode === "signup" ? "At least 8 characters" : "••••••••"}
                    className="pl-8 pr-9"
                    value={form.password}
                    onChange={set("password")}
                    required
                    disabled={loading}
                  />
                  <button type="button" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowPassword((p) => !p)}>
                    {showPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                  </button>
                </div>
              </div>
            )}

            {mode === "signup" && (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="dialog-confirm">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                  <Input id="dialog-confirm" type={showPassword ? "text" : "password"} placeholder="••••••••" className="pl-8" value={form.confirmPassword} onChange={set("confirmPassword")} required disabled={loading} />
                </div>
              </div>
            )}

            <Button type="submit" className="w-full mt-1" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="size-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  {mode === "signin" ? "Signing in..." : mode === "signup" ? "Creating account..." : "Sending..."}
                </span>
              ) : title}
            </Button>
          </form>

          <p className="text-xs text-center text-muted-foreground">
            {mode === "signin" && (<>No account? <button className="text-primary hover:underline font-medium" onClick={() => setMode("signup")}>Sign up</button></>)}
            {mode === "signup" && (<>Have an account? <button className="text-primary hover:underline font-medium" onClick={() => setMode("signin")}>Sign in</button></>)}
            {mode === "forgot" && (<button className="text-primary hover:underline font-medium" onClick={() => setMode("signin")}>← Back to sign in</button>)}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

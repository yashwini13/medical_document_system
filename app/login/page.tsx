"use client"

import { useState } from "react"
import Link from "next/link"
import { HeartPulse, Eye, EyeOff, Mail, Lock, Chrome } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

type Mode = "signin" | "signup" | "forgot"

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

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("signin")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: "", password: "", name: "", confirmPassword: "" })

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [key]: e.target.value }))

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
    await new Promise((r) => setTimeout(r, 1200)) // simulate API call
    setLoading(false)

    if (mode === "forgot") {
      toast.success("Reset link sent!", {
        description: `Check ${form.email} for a password reset link.`,
      })
      setMode("signin")
      return
    }

    toast.success(mode === "signin" ? "Welcome back!" : "Account created!", {
      description: "Redirecting to your dashboard...",
    })
    // In real app: router.push("/") after successful auth
  }

  const handleGoogle = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    toast.success("Signed in with Google!", {
      description: "Redirecting to your dashboard...",
    })
    // In real app: signIn("google") with NextAuth or supabase.auth.signInWithOAuth
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-sidebar flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-sidebar-primary">
            <HeartPulse className="size-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <p className="text-sidebar-foreground font-semibold font-serif text-lg">HealthVault</p>
            <p className="text-sidebar-foreground/60 text-xs">Document Manager</p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h1 className="text-4xl font-bold text-sidebar-foreground font-serif leading-tight">
            Your family's health,<br />
            all in one place.
          </h1>
          <p className="text-sidebar-foreground/70 text-base leading-relaxed max-w-sm">
            Securely store and manage health documents, track appointments, and stay on top of medications for every member of your family.
          </p>
          <div className="flex flex-col gap-3">
            {[
              "Secure document storage for your whole family",
              "Smart appointment & medication reminders",
              "Share records with your doctors instantly",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="size-1.5 rounded-full bg-sidebar-primary shrink-0" />
                <p className="text-sidebar-foreground/80 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sidebar-foreground/40 text-xs">
          © 2026 HealthVault · Your data is encrypted and never shared.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-2 mb-8">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <HeartPulse className="size-4 text-primary-foreground" />
          </div>
          <span className="font-semibold font-serif">HealthVault</span>
        </div>

        <div className="w-full max-w-sm flex flex-col gap-6">
          {/* Heading */}
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold font-serif">
              {mode === "signin" && "Welcome back"}
              {mode === "signup" && "Create your account"}
              {mode === "forgot" && "Reset your password"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {mode === "signin" && "Sign in to access your health dashboard"}
              {mode === "signup" && "Get started with HealthVault for free"}
              {mode === "forgot" && "We'll send you a link to reset your password"}
            </p>
          </div>

          {/* Google button — shown on signin and signup */}
          {mode !== "forgot" && (
            <>
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={handleGoogle}
                disabled={loading}
              >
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

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name — signup only */}
            {mode === "signup" && (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Alex Morgan"
                  value={form.name}
                  onChange={set("name")}
                  required
                  disabled={loading}
                />
              </div>
            )}

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="alex@example.com"
                  className="pl-8"
                  value={form.email}
                  onChange={set("email")}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password — not on forgot */}
            {mode !== "forgot" && (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  {mode === "signin" && (
                    <button
                      type="button"
                      className="text-xs text-primary hover:underline"
                      onClick={() => setMode("forgot")}
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder={mode === "signup" ? "At least 8 characters" : "••••••••"}
                    className="pl-8 pr-9"
                    value={form.password}
                    onChange={set("password")}
                    required
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowPassword((p) => !p)}
                  >
                    {showPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                  </button>
                </div>
              </div>
            )}

            {/* Confirm password — signup only */}
            {mode === "signup" && (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pl-8"
                    value={form.confirmPassword}
                    onChange={set("confirmPassword")}
                    required
                    disabled={loading}
                  />
                </div>
              </div>
            )}

            <Button type="submit" className="w-full mt-1" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="size-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  {mode === "signin" && "Signing in..."}
                  {mode === "signup" && "Creating account..."}
                  {mode === "forgot" && "Sending link..."}
                </span>
              ) : (
                <>
                  {mode === "signin" && "Sign In"}
                  {mode === "signup" && "Create Account"}
                  {mode === "forgot" && "Send Reset Link"}
                </>
              )}
            </Button>
          </form>

          {/* Mode switcher */}
          <p className="text-sm text-center text-muted-foreground">
            {mode === "signin" && (
              <>Don't have an account?{" "}
                <button className="text-primary hover:underline font-medium" onClick={() => setMode("signup")}>
                  Sign up
                </button>
              </>
            )}
            {mode === "signup" && (
              <>Already have an account?{" "}
                <button className="text-primary hover:underline font-medium" onClick={() => setMode("signin")}>
                  Sign in
                </button>
              </>
            )}
            {mode === "forgot" && (
              <button className="text-primary hover:underline font-medium" onClick={() => setMode("signin")}>
                ← Back to sign in
              </button>
            )}
          </p>

          {mode === "signup" && (
            <p className="text-xs text-center text-muted-foreground">
              By creating an account you agree to our{" "}
              <a href="#" className="underline hover:text-foreground">Terms of Service</a>
              {" "}and{" "}
              <a href="#" className="underline hover:text-foreground">Privacy Policy</a>.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

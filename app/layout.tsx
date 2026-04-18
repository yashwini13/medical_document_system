import { ProfileProvider } from "./context/ProfileContext"
import type { Metadata, Viewport } from 'next'
import { Inter, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from "@/components/ui/sonner"
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" })

export const metadata: Metadata = {
  title: 'HealthVault - Health Document Management',
  description: 'Centralized health document management dashboard for your family',
}

export const viewport: Viewport = {
  themeColor: '#2d7ca5',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${dmSans.variable} font-sans antialiased`}>
        <ProfileProvider>
          {children}
        </ProfileProvider>
        <Toaster
  position="bottom-right"
  toastOptions={{
    className:
      "bg-card text-card-foreground border border-border rounded-xl shadow-md backdrop-blur-sm",
  }}
/>
        <Analytics />
      </body>
    </html>
  )
}

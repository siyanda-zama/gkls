"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { AuthForm } from "@/components/auth-form"
import { RoleSelection, type UserRole } from "@/components/role-selection"
import { UserProfile } from "@/components/user-profile"
import { PWAInstallPrompt } from "@/components/pwa-install-prompt"

// Dashboard Components
import { OrganizerDashboard } from "@/components/organizer-dashboard"
import { OrganizerLiveDashboard } from "@/components/organizer-live-dashboard"
import { PostEventAnalytics } from "@/components/post-event-analytics"
import { StaffDashboard } from "@/components/staff-dashboard"
import { VolunteerDashboard } from "@/components/volunteer-dashboard"
import { AttendeeDashboard } from "@/components/attendee-dashboard"

// Existing AR Components (for during-event attendee features)
import { ARNavigation } from "@/components/ar-navigation"
import { ARNetworking } from "@/components/ar-networking"
import { ARResearch } from "@/components/ar-research"
import { ARExperiences } from "@/components/ar-experiences"
import { LivestreamHub } from "@/components/livestream-hub"

import {
  Camera, Users, Wifi, Sparkles, Settings, UserCog, HandHelping,
  User, Calendar, BarChart3, Activity, Clock, ChevronDown, Crown
} from "lucide-react"

// GKLS Dot Grid Component
function GKLSDots({ className = "" }: { className?: string }) {
  return (
    <div className={`gkls-dots animated ${className}`}>
      <span /><span /><span />
      <span /><span /><span />
      <span /><span /><span />
    </div>
  )
}

export default function HomePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [userRole, setUserRole] = useState<UserRole | null>(null)
  const [showRoleSelection, setShowRoleSelection] = useState(false)
  const [eventPhase, setEventPhase] = useState<"pre" | "during" | "post">("pre")
  const [organizerSection, setOrganizerSection] = useState<"manage" | "live" | "analytics">("manage")
  const [activeLivestream, setActiveLivestream] = useState<string | null>(null)
  const [activeAttendeeTab, setActiveAttendeeTab] = useState("navigate")

  const handleAuthSuccess = (userData: any) => {
    setIsAuthenticated(true)
    setUser(userData)
    setShowRoleSelection(true)
  }

  const handleRoleSelect = (role: UserRole, roleData: any) => {
    setUserRole(role)
    setUser({ ...user, ...roleData })
    setShowRoleSelection(false)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(null)
    setUserRole(null)
    setShowRoleSelection(false)
  }

  // Show role selection screen
  if (showRoleSelection) {
    return <RoleSelection onRoleSelect={handleRoleSelect} />
  }

  // Show login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen header-gradient flex flex-col relative overflow-hidden">
        {/* GKLS Background Image */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Image
            src="/gkls-bg-2.jpg"
            alt=""
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Geometric Brand Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Pentagon shapes */}
          <div className="gkls-geometric w-32 h-32 top-10 right-[-20px] opacity-30 ar-float" />
          <div className="gkls-geometric w-24 h-24 bottom-40 left-[-10px] opacity-20 ar-float" style={{animationDelay: '2s'}} />

          {/* Dot grids */}
          <div className="absolute top-16 right-16 opacity-40">
            <GKLSDots />
          </div>
          <div className="absolute bottom-60 left-8 opacity-30">
            <GKLSDots />
          </div>

          {/* Wave lines overlay from brand */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
        </div>

        {/* Mobile-Native Header */}
        <div className="pt-safe px-6 py-8 text-center fade-in relative z-10">
          <div className="inline-block mb-4 crown-shine">
            <Image
              src="/gkls-logo.png"
              alt="GKLS"
              width={200}
              height={200}
              priority
              unoptimized
              className="w-48 h-auto drop-shadow-2xl"
            />
          </div>
          <h2 className="text-white/90 text-sm font-semibold tracking-[0.2em] uppercase slide-up">
            Global Kingdom Leadership Summit
          </h2>
        </div>

        {/* Stats Banner */}
        <div className="px-6 mb-6 slide-up relative z-10">
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-2 glass-dark rounded-full px-4 py-2">
              <div className="w-2 h-2 bg-[var(--secondary)] rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-white">Leadership Summit 2025</span>
            </div>
          </div>
        </div>

        {/* Auth Card */}
        <div className="flex-1 bg-background rounded-t-[32px] px-6 py-8 slide-up shadow-xl relative z-10">
          {/* Gold accent line */}
          <div className="gold-accent-line w-16 mx-auto mb-6 rounded-full" />

          <AuthForm onAuthSuccess={handleAuthSuccess} />

          {/* Features Grid */}
          <div className="mt-10 page-enter">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">For Everyone</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="mobile-card bg-card p-4 text-center stagger-1">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Settings className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">Organizers</h3>
                <p className="text-xs text-muted-foreground">Create & manage events</p>
              </div>

              <div className="mobile-card bg-card p-4 text-center stagger-2">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <User className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-sm mb-1">Delegates</h3>
                <p className="text-xs text-muted-foreground">Discover & register</p>
              </div>

              <div className="mobile-card bg-card p-4 text-center stagger-3">
                <div className="w-12 h-12 rounded-2xl bg-[var(--secondary)]/10 flex items-center justify-center mx-auto mb-3">
                  <UserCog className="w-6 h-6 text-[var(--secondary)]" />
                </div>
                <h3 className="font-semibold text-sm mb-1">Staff</h3>
                <p className="text-xs text-muted-foreground">Coordinate teams</p>
              </div>

              <div className="mobile-card bg-card p-4 text-center stagger-4">
                <div className="w-12 h-12 rounded-2xl bg-[var(--success)]/10 flex items-center justify-center mx-auto mb-3">
                  <HandHelping className="w-6 h-6 text-[var(--success)]" />
                </div>
                <h3 className="font-semibold text-sm mb-1">Volunteers</h3>
                <p className="text-xs text-muted-foreground">Task management</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Show livestream if active (for attendees)
  if (activeLivestream) {
    return (
      <LivestreamHub
        sessionTitle="Opening Keynote: Kingdom Leadership in the 21st Century"
        sessionId="session-001"
        livestreamUrl="https://www.youtube.com/embed/SUIOTaeFPIY"
        speaker="Dr. Jane Smith"
        inPersonCount={247}
        virtualCount={156}
        onClose={() => setActiveLivestream(null)}
      />
    )
  }

  // Helper function to get role badge
  const getRoleBadge = () => {
    switch (userRole) {
      case "organizer":
        return (
          <Badge className="bg-primary">
            <Settings className="w-3 h-3 mr-1" />
            Organizer
          </Badge>
        )
      case "staff":
        return (
          <Badge className="bg-chart-2">
            <UserCog className="w-3 h-3 mr-1" />
            Staff
          </Badge>
        )
      case "volunteer":
        return (
          <Badge className="bg-chart-3">
            <HandHelping className="w-3 h-3 mr-1" />
            Volunteer
          </Badge>
        )
      case "attendee":
        return (
          <Badge className="bg-accent">
            <User className="w-3 h-3 mr-1" />
            Delegate
          </Badge>
        )
    }
  }

  // ORGANIZER DASHBOARD
  if (userRole === "organizer") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[var(--primary)]/[0.03] via-[var(--background)] to-[var(--accent)]/[0.02] page-enter">
        <PWAInstallPrompt />

        {/* Header */}
        <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)] shadow-lg">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img src="/gkls-bg-1.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="container mx-auto px-4 py-3 flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center crown-shine">
                <Image src="/gkls-logo.png" alt="GKLS" width={28} height={28} unoptimized />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">GKLS Organizer</h1>
                <p className="text-xs text-white/70">Event Management Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {getRoleBadge()}
              <UserProfile user={user} onLogout={handleLogout} />
            </div>
          </div>

          {/* Phase Navigation */}
          <div className="container mx-auto px-4 pb-3 relative z-10">
            <div className="flex gap-2">
              {[
                { key: "manage" as const, label: "Pre-Event", icon: Calendar },
                { key: "live" as const, label: "During Event", icon: Activity },
                { key: "analytics" as const, label: "Post-Event", icon: BarChart3 },
              ].map(phase => (
                <Button
                  key={phase.key}
                  variant="outline"
                  size="sm"
                  className={`rounded-full border-white/20 transition-all ${
                    organizerSection === phase.key
                      ? "bg-white/20 text-white border-white/40 shadow-md"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                  onClick={() => setOrganizerSection(phase.key)}
                >
                  <phase.icon className="w-4 h-4 mr-2" />
                  {phase.label}
                </Button>
              ))}
            </div>
          </div>
          <div className="h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-6 page-enter">
          {organizerSection === "manage" && (
            <OrganizerDashboard user={user} onNavigate={(section) => {
              if (section === "analytics") setOrganizerSection("analytics")
            }} />
          )}
          {organizerSection === "live" && <OrganizerLiveDashboard user={user} />}
          {organizerSection === "analytics" && <PostEventAnalytics user={user} />}
        </main>
      </div>
    )
  }

  // STAFF DASHBOARD
  if (userRole === "staff") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[var(--accent)]/[0.03] via-[var(--background)] to-[var(--primary)]/[0.02] page-enter">
        <PWAInstallPrompt />

        {/* Header */}
        <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0a0a3e] via-[var(--accent)] to-[var(--primary)] shadow-lg">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img src="/gkls-bg-2.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="container mx-auto px-4 py-3 flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center crown-shine">
                <Image src="/gkls-logo.png" alt="GKLS" width={28} height={28} unoptimized />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">GKLS Staff Portal</h1>
                <p className="text-xs text-white/70">Event coordination & management</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {getRoleBadge()}
              <UserProfile user={user} onLogout={handleLogout} />
            </div>
          </div>
          <div className="h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-6 page-enter">
          <StaffDashboard user={user} />
        </main>
      </div>
    )
  }

  // VOLUNTEER DASHBOARD
  if (userRole === "volunteer") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[var(--success)]/[0.03] via-[var(--background)] to-[var(--primary)]/[0.02] page-enter">
        <PWAInstallPrompt />

        {/* Header */}
        <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0a0a3e] via-[var(--primary)] to-[var(--success)] shadow-lg">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img src="/gkls-bg-1.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="container mx-auto px-4 py-3 flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center crown-shine">
                <Image src="/gkls-logo.png" alt="GKLS" width={28} height={28} unoptimized />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">GKLS Volunteer</h1>
                <p className="text-xs text-white/70">Your tasks and schedule</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {getRoleBadge()}
              <UserProfile user={user} onLogout={handleLogout} />
            </div>
          </div>
          <div className="h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-6 page-enter">
          <VolunteerDashboard user={user} />
        </main>
      </div>
    )
  }

  // ATTENDEE DASHBOARD
  if (userRole === "attendee") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[var(--primary)]/[0.04] via-[var(--background-secondary)] to-[var(--accent)]/[0.03] flex flex-col pb-20 page-enter">
        <PWAInstallPrompt />

        {/* Mobile Header */}
        <header className="header-gradient sticky top-0 z-50 shadow-lg">
          <div className="px-4 py-3 flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center crown-shine">
                <Image
                  src="/gkls-logo.png"
                  alt="GKLS"
                  width={28}
                  height={28}
                  unoptimized
                />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">GKLS</h1>
                <p className="text-xs text-white/80">Leadership Summit</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <GKLSDots className="opacity-60" />
              <UserProfile user={user} onLogout={handleLogout} />
            </div>
          </div>
          {/* Gold accent line at bottom of header */}
          <div className="h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent relative z-10" />
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto px-4 py-6 page-enter">
          <AttendeeDashboard user={user} />
        </main>
      </div>
    )
  }

  // Default fallback (should not reach here)
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Welcome to GKLS</CardTitle>
          <CardDescription>Something went wrong. Please try again.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleLogout}>Return to Login</Button>
        </CardContent>
      </Card>
    </div>
  )
}

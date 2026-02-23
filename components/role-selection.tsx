"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  User, Check, Settings, Users, ClipboardList, Calendar,
  BarChart3, Ticket, Building2, UserCog, HandHelping
} from "lucide-react"

// Role types for GKLS Platform
export type UserRole = "organizer" | "staff" | "volunteer" | "attendee"

interface RoleSelectionProps {
  onRoleSelect: (role: UserRole, userData: any) => void
}

export function RoleSelection({ onRoleSelect }: RoleSelectionProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)

  const roles = [
    {
      id: "organizer" as UserRole,
      icon: Settings,
      iconColor: "text-primary",
      title: "Event Organizer",
      description: "I'm managing this event",
      features: [
        { icon: Calendar, text: "Create & manage events" },
        { icon: Ticket, text: "Configure tickets & pricing" },
        { icon: Users, text: "Manage speakers & agenda" },
        { icon: BarChart3, text: "View analytics & reports" },
        { icon: UserCog, text: "Staff & volunteer management" },
      ],
      badge: "Full Access",
      badgeColor: "bg-primary",
    },
    {
      id: "staff" as UserRole,
      icon: UserCog,
      iconColor: "text-chart-2",
      title: "Event Staff",
      description: "I'm helping run this event",
      features: [
        { icon: ClipboardList, text: "View event details" },
        { icon: Users, text: "Manage volunteers" },
        { icon: BarChart3, text: "View attendance data" },
        { icon: Calendar, text: "Monitor schedules" },
      ],
      badge: "Limited Admin",
      badgeColor: "bg-chart-2",
    },
    {
      id: "volunteer" as UserRole,
      icon: HandHelping,
      iconColor: "text-chart-3",
      title: "Volunteer",
      description: "I'm volunteering at this event",
      features: [
        { icon: ClipboardList, text: "View assigned tasks" },
        { icon: Calendar, text: "Check shift schedules" },
        { icon: Building2, text: "See venue information" },
      ],
      badge: "Task Access",
      badgeColor: "bg-chart-3",
    },
    {
      id: "attendee" as UserRole,
      icon: User,
      iconColor: "text-accent",
      title: "Event Attendee",
      description: "I'm attending an event",
      features: [
        { icon: Calendar, text: "Browse & discover events" },
        { icon: Ticket, text: "Register & purchase tickets" },
        { icon: Building2, text: "Check-in & navigate venue" },
        { icon: Users, text: "Network with attendees" },
      ],
      badge: "Attendee Access",
      badgeColor: "bg-accent",
    },
  ]

  const handleSelectRole = (roleId: UserRole) => {
    setSelectedRole(roleId)
  }

  const handleContinue = () => {
    if (selectedRole) {
      const roleConfig = roles.find(r => r.id === selectedRole)
      const userData = {
        role: selectedRole,
        permissions: getPermissionsForRole(selectedRole),
        timestamp: new Date().toISOString(),
      }
      onRoleSelect(selectedRole, userData)
    }
  }

  // Define permissions for each role
  const getPermissionsForRole = (role: UserRole) => {
    switch (role) {
      case "organizer":
        return {
          canCreateEvents: true,
          canEditEvents: true,
          canManageTickets: true,
          canManageSpeakers: true,
          canManageStaff: true,
          canViewAnalytics: true,
          canExportData: true,
          canSendNotifications: true,
        }
      case "staff":
        return {
          canCreateEvents: false,
          canEditEvents: false,
          canManageTickets: false,
          canManageSpeakers: false,
          canManageStaff: false,
          canManageVolunteers: true,
          canViewAnalytics: true,
          canViewAttendees: true,
          canCheckInAttendees: true,
        }
      case "volunteer":
        return {
          canViewTasks: true,
          canUpdateTaskStatus: true,
          canViewSchedule: true,
          canViewVenueInfo: true,
        }
      case "attendee":
        return {
          canBrowseEvents: true,
          canRegister: true,
          canPurchaseTickets: true,
          canCheckIn: true,
          canViewAgenda: true,
          canNetworking: true,
          canSubmitQuestions: true,
          canVotePolls: true,
        }
      default:
        return {}
    }
  }

  return (
    <div className="min-h-screen header-gradient flex flex-col p-6 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 right-5 w-28 h-28 ar-float">
          <img src="/gkls-logo.png" alt="" className="opacity-50 w-full h-full" />
        </div>
        <div className="absolute bottom-40 left-5 w-20 h-20 ar-float" style={{animationDelay: '1.5s'}}>
          <img src="/gkls-logo.png" alt="" className="opacity-30 w-full h-full" />
        </div>
      </div>

      {/* Header */}
      <div className="text-center space-y-4 mb-6 fade-in relative z-10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md mb-4 ar-float">
          <User className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white">
          Welcome to<br/>GKLS
        </h1>
        <p className="text-base text-white/90">
          Select your role to continue
        </p>
      </div>

      {/* Role Cards - 2x2 Grid on larger screens */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 slide-up relative z-10">
        {roles.map((role) => {
          const Icon = role.icon
          const isSelected = selectedRole === role.id

          return (
            <button
              key={role.id}
              className={`mobile-card w-full p-4 text-left transition-all ${
                isSelected
                  ? "ring-4 ring-[var(--secondary)] bg-white scale-[1.02]"
                  : "bg-white/95 hover:bg-white"
              }`}
              onClick={() => handleSelectRole(role.id)}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  isSelected ? "bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)]" : "bg-[var(--primary-light)]"
                }`}>
                  <Icon className={`w-7 h-7 ${isSelected ? "text-white" : "text-[var(--primary)]"}`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <h3 className="text-base font-bold text-[var(--primary)]">{role.title}</h3>
                      <p className="text-xs text-[var(--muted-foreground)]">{role.description}</p>
                    </div>
                    {isSelected && (
                      <div className="bg-[var(--secondary)] rounded-full p-1 flex-shrink-0">
                        <Check className="w-4 h-4 text-[var(--secondary-foreground)]" />
                      </div>
                    )}
                  </div>

                  {/* Badge */}
                  <Badge className={`${role.badgeColor} text-white text-[10px] mt-1`}>
                    {role.badge}
                  </Badge>

                  {/* Features - show only first 3 */}
                  <div className="space-y-1 mt-2">
                    {role.features.slice(0, 3).map((feature, index) => {
                      const FeatureIcon = feature.icon
                      return (
                        <div key={index} className="flex items-center gap-2 text-xs">
                          <FeatureIcon className={`w-3 h-3 ${isSelected ? "text-[var(--secondary)]" : "text-[var(--primary)]"}`} />
                          <span className="text-[var(--muted-foreground)] truncate">{feature.text}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Continue Button */}
      {selectedRole && (
        <div className="slide-up relative z-10">
          <Button
            className="w-full mobile-button h-14 text-base font-semibold bg-[var(--secondary)] hover:bg-[var(--secondary-hover)] text-[var(--secondary-foreground)]"
            onClick={handleContinue}
          >
            Continue as {roles.find((r) => r.id === selectedRole)?.title}
            <Check className="w-5 h-5 ml-2" />
          </Button>
          <p className="text-xs text-center text-white/80 mt-3">
            You can change this later in settings
          </p>
        </div>
      )}
    </div>
  )
}

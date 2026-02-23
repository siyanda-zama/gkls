"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { User, Building, LogOut, QrCode, Trophy } from "lucide-react"

interface UserProfileProps {
  user: any
  onLogout: () => void
  showFullProfile?: boolean
}

export function UserProfile({ user, onLogout, showFullProfile = false }: UserProfileProps) {
  const [showQR, setShowQR] = useState(false)

  // Get role-specific badge color
  const getRoleBadgeColor = () => {
    if (user?.role === "in-person") return "bg-chart-3"
    if (user?.role === "virtual") return "bg-accent"
    if (user?.role === "sponsor") return "bg-primary"
    return "bg-primary"
  }

  const getRoleDisplayName = () => {
    if (user?.role === "in-person") return "In-Person Attendee"
    if (user?.role === "virtual") return "Virtual Attendee"
    if (user?.role === "sponsor") return "Sponsor/Exhibitor"
    return user?.role || "Conference Attendee"
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2 p-2 hover:bg-muted">
          <Avatar className="h-8 w-8 ring-2 ring-primary/20">
            <AvatarImage src={`/placeholder.svg?height=32&width=32&query=professional+avatar`} />
            <AvatarFallback className={getRoleBadgeColor()}>{user?.name?.charAt(0) || "U"}</AvatarFallback>
          </Avatar>
          <span className="hidden md:inline font-medium">{user?.name || "Demo User"}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <Card className="border-0 shadow-none">
          <CardHeader className="text-center pb-4">
            <Avatar className="h-16 w-16 mx-auto mb-2 ring-4 ring-primary/20">
              <AvatarImage src={`/placeholder.svg?height=64&width=64&query=professional+avatar`} />
              <AvatarFallback className={`text-lg ${getRoleBadgeColor()}`}>{user?.name?.charAt(0) || "U"}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-lg">{user?.name || "Demo User"}</CardTitle>
            <CardDescription>{user?.email || "demo@gkls2025.com"}</CardDescription>
            <Badge className={`mt-2 ${getRoleBadgeColor()}`}>
              {getRoleDisplayName()}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            {user?.company && (
              <div className="flex items-center gap-2 text-sm">
                <Building className="h-4 w-4 text-muted-foreground" />
                <span>{user.company}</span>
              </div>
            )}

            {user?.presence?.location && (
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{user.presence.location}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <Trophy className="h-4 w-4 text-accent" />
              <Badge variant="secondary" className="text-xs">AR Pioneer</Badge>
              <Badge variant="outline" className="text-xs">Networker</Badge>
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-2">
              {(user?.role === "in-person" || user?.role === "virtual") && (
                <>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => setShowQR(!showQR)}
                  >
                    <QrCode className="h-4 w-4 mr-2" />
                    {showQR ? "Hide" : "Show"} AR Badge
                  </Button>

                  {showQR && (
                    <div className="bg-white p-4 rounded-lg text-center">
                      <div className="w-32 h-32 mx-auto bg-black rounded-lg flex items-center justify-center mb-2">
                        <QrCode className="h-16 w-16 text-white" />
                      </div>
                      <p className="text-xs text-muted-foreground">Scan for AR networking</p>
                    </div>
                  )}
                </>
              )}

              <Button
                variant="destructive"
                className="w-full justify-start ar-glow hover:scale-105 transition-transform"
                onClick={onLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  )
}

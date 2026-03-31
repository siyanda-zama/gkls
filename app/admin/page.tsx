"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Ticket, TrendingUp, Calendar, Loader2 } from "lucide-react"

interface Registration {
  id: string
  ticketType: string
  createdAt: string
}

export default function AdminPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchRegistrations()
  }, [])

  const fetchRegistrations = async () => {
    try {
      const response = await fetch('/api/registrations')
      const data = await response.json()
      setRegistrations(data.registrations || [])
    } catch (error) {
      console.error('Error fetching registrations:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const ticketCounts = registrations.reduce((acc, reg) => {
    acc[reg.ticketType] = (acc[reg.ticketType] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--primary)]/[0.03] via-[var(--background)] to-[var(--accent)]/[0.02]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)] shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center">
              <Image src="/gkls-logo.png" alt="GKLS" width={28} height={28} unoptimized />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">GKLS Organizer</h1>
              <p className="text-xs text-white/70">Dashboard Overview</p>
            </div>
          </div>
          <Badge className="bg-primary">Organizer</Badge>
        </div>
        <div className="h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Registrations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold">{registrations.length}</span>
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              {Object.entries(ticketCounts).map(([type, count]) => (
                <Card key={type}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{type} Tickets</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold">{count}</span>
                      <Ticket className="w-8 h-8 text-accent" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Coming Soon Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Advanced Analytics', 'Email Notifications', 'Payment Processing', 'Export Data'].map((feature) => (
                <Card key={feature} className="opacity-60">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {feature}
                      <Badge variant="outline">Coming Soon</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    This feature will be available in a future update.
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Link to Staff View */}
            <Card>
              <CardContent className="pt-6 text-center">
                <a href="/staff" className="text-primary hover:underline font-semibold">
                  View Detailed Registrations →
                </a>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  )
}

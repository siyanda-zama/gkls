"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Mail, Phone, Building, Loader2 } from "lucide-react"

interface Registration {
  id: string
  fullName: string
  email: string
  phone: string
  ticketType: string
  organization?: string
  notes?: string
  createdAt: string
}

export default function StaffPage() {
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--accent)]/[0.03] via-[var(--background)] to-[var(--primary)]/[0.02]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0a0a3e] via-[var(--accent)] to-[var(--primary)] shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center">
              <Image src="/gkls-logo.png" alt="GKLS" width={28} height={28} unoptimized />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">GKLS Staff Portal</h1>
              <p className="text-xs text-white/70">Event Registrations</p>
            </div>
          </div>
          <Badge className="bg-chart-2">Staff Access</Badge>
        </div>
        <div className="h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Event Registrations ({registrations.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : registrations.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No registrations yet
              </div>
            ) : (
              <div className="space-y-4">
                {registrations.map((reg) => (
                  <Card key={reg.id} className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{reg.fullName}</h3>
                        <Badge className="mt-1">{reg.ticketType}</Badge>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(reg.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{reg.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{reg.phone}</span>
                      </div>
                      {reg.organization && (
                        <div className="flex items-center gap-2">
                          <Building className="w-4 h-4 text-muted-foreground" />
                          <span>{reg.organization}</span>
                        </div>
                      )}
                      {reg.notes && (
                        <div className="mt-2 p-2 bg-muted rounded text-xs">
                          <strong>Notes:</strong> {reg.notes}
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

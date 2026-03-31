"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Users, Mail, Phone, Building, Loader2, Search, Download,
  Filter, Calendar, Clock, UserCheck, RefreshCw, FileSpreadsheet
} from "lucide-react"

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
  const [filteredRegistrations, setFilteredRegistrations] = useState<Registration[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterTicketType, setFilterTicketType] = useState<string>("all")
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    fetchRegistrations()
  }, [])

  useEffect(() => {
    filterRegistrations()
  }, [searchQuery, filterTicketType, registrations])

  const fetchRegistrations = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/registrations')
      const data = await response.json()
      setRegistrations(data.registrations || [])
      setLastRefresh(new Date())
    } catch (error) {
      console.error('Error fetching registrations:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filterRegistrations = () => {
    let filtered = registrations

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(reg =>
        reg.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reg.phone.includes(searchQuery) ||
        reg.organization?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Ticket type filter
    if (filterTicketType !== "all") {
      filtered = filtered.filter(reg => reg.ticketType === filterTicketType)
    }

    setFilteredRegistrations(filtered)
  }

  const exportToCSV = () => {
    const headers = ["Full Name", "Email", "Phone", "Ticket Type", "Organization", "Notes", "Registration Date"]
    const csvData = filteredRegistrations.map(reg => [
      reg.fullName,
      reg.email,
      reg.phone,
      reg.ticketType,
      reg.organization || "",
      reg.notes || "",
      new Date(reg.createdAt).toLocaleString()
    ])

    const csv = [
      headers.join(","),
      ...csvData.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n")

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `gkls-registrations-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  const ticketTypes = ["all", "General", "VIP", "Student", "Speaker"]
  const ticketCounts = registrations.reduce((acc, reg) => {
    acc[reg.ticketType] = (acc[reg.ticketType] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === "GKLS_2026") {
      setIsAuthenticated(true)
    } else {
      alert("Incorrect password")
      setPassword("")
    }
  }

  // Password protection screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen header-gradient flex items-center justify-center p-6">
        <Card className="max-w-md w-full p-8">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-chart-2/10 flex items-center justify-center">
              <UserCheck className="w-8 h-8 text-chart-2" />
            </div>
            <CardTitle className="text-2xl">Staff Portal</CardTitle>
            <CardDescription>Enter password to access registration management</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter staff password"
                  className="h-12"
                  autoFocus
                />
              </div>
              <Button type="submit" className="w-full h-12">
                Access Portal
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--accent)]/[0.03] via-[var(--background)] to-[var(--primary)]/[0.02]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0a0a3e] via-[var(--accent)] to-[var(--primary)] shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center">
                <Image src="/gkls-logo.png" alt="GKLS" width={28} height={28} unoptimized />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">GKLS Staff Portal</h1>
                <p className="text-xs text-white/70">Event Registration Management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-chart-2 hidden md:flex">
                <UserCheck className="w-3 h-3 mr-1" />
                Staff Access
              </Badge>
              <Button
                size="sm"
                variant="outline"
                className="text-white border-white/20 hover:bg-white/10"
                onClick={fetchRegistrations}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-3">
              <div className="text-xs text-white/70">Total</div>
              <div className="text-2xl font-bold text-white">{registrations.length}</div>
            </div>
            {Object.entries(ticketCounts).slice(0, 3).map(([type, count]) => (
              <div key={type} className="bg-white/10 backdrop-blur-md rounded-lg p-3">
                <div className="text-xs text-white/70">{type}</div>
                <div className="text-2xl font-bold text-white">{count}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Filters & Actions */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Registrations ({filteredRegistrations.length})
                </CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <Clock className="w-3 h-3" />
                  Last updated: {isMounted ? lastRefresh.toLocaleTimeString() : '--:--:--'}
                </CardDescription>
              </div>
              <Button onClick={exportToCSV} className="w-full md:w-auto">
                <Download className="w-4 h-4 mr-2" />
                Export to CSV
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, phone, or organization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Ticket Type Filter */}
            <div className="flex gap-2 flex-wrap">
              <Filter className="w-5 h-5 text-muted-foreground mt-2" />
              {ticketTypes.map((type) => (
                <Button
                  key={type}
                  size="sm"
                  variant={filterTicketType === type ? "default" : "outline"}
                  onClick={() => setFilterTicketType(type)}
                >
                  {type === "all" ? "All Tickets" : type}
                  {type !== "all" && ticketCounts[type] && (
                    <Badge className="ml-2" variant="secondary">{ticketCounts[type]}</Badge>
                  )}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Registrations List */}
        <Card>
          <CardContent className="pt-6">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : filteredRegistrations.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  {searchQuery || filterTicketType !== "all"
                    ? "No registrations match your filters"
                    : "No registrations yet"}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRegistrations.map((reg, index) => (
                  <Card key={reg.id} className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-primary">
                            {index + 1}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{reg.fullName}</h3>
                          <div className="flex gap-2 mt-1">
                            <Badge>{reg.ticketType}</Badge>
                            <Badge variant="outline" className="text-xs">
                              <Calendar className="w-3 h-3 mr-1" />
                              {new Date(reg.createdAt).toLocaleDateString()}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-3 text-sm ml-13">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span className="break-all">{reg.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span>{reg.phone}</span>
                      </div>
                      {reg.organization && (
                        <div className="flex items-center gap-2 md:col-span-2">
                          <Building className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          <span>{reg.organization}</span>
                        </div>
                      )}
                      {reg.notes && (
                        <div className="md:col-span-2 mt-2 p-3 bg-muted/50 rounded-lg">
                          <strong className="text-xs text-muted-foreground uppercase">Notes:</strong>
                          <p className="text-sm mt-1">{reg.notes}</p>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer Info */}
        <Card className="bg-muted/50">
          <CardContent className="py-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Showing {filteredRegistrations.length} of {registrations.length} registrations</span>
              <span className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4" />
                Export available in CSV format
              </span>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

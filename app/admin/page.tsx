"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Users, Ticket, TrendingUp, Calendar, Loader2, ArrowRight,
  BarChart3, PieChart, Activity, Clock, Download, Mail,
  DollarSign, Target, Zap, RefreshCw, ExternalLink
} from "lucide-react"

interface Registration {
  id: string
  ticketType: string
  createdAt: string
  email: string
  organization?: string
}

export default function AdminPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [isLoading, setIsLoading] = useState(true)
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

  const ticketCounts = registrations.reduce((acc, reg) => {
    acc[reg.ticketType] = (acc[reg.ticketType] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Calculate growth (registrations in last 24h)
  const last24h = registrations.filter(reg => {
    const regDate = new Date(reg.createdAt)
    const dayAgo = new Date()
    dayAgo.setHours(dayAgo.getHours() - 24)
    return regDate > dayAgo
  }).length

  // Calculate organizations
  const uniqueOrgs = new Set(registrations.filter(r => r.organization).map(r => r.organization)).size

  // Registration timeline (last 7 days)
  const getRegistrationsByDay = () => {
    const days = 7
    const result: { day: string; count: number }[] = []

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      date.setHours(0, 0, 0, 0)

      const nextDate = new Date(date)
      nextDate.setDate(nextDate.getDate() + 1)

      const count = registrations.filter(reg => {
        const regDate = new Date(reg.createdAt)
        return regDate >= date && regDate < nextDate
      }).length

      result.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        count
      })
    }

    return result
  }

  const registrationTimeline = getRegistrationsByDay()
  const maxDailyRegistrations = Math.max(...registrationTimeline.map(d => d.count), 1)

  // Ticket type percentages
  const totalRegistrations = registrations.length
  const ticketPercentages = Object.entries(ticketCounts).map(([type, count]) => ({
    type,
    count,
    percentage: totalRegistrations > 0 ? (count / totalRegistrations) * 100 : 0
  }))

  const ticketColors: Record<string, string> = {
    General: "bg-blue-500",
    VIP: "bg-purple-500",
    Student: "bg-green-500",
    Speaker: "bg-orange-500"
  }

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
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Admin Portal</CardTitle>
            <CardDescription>Enter password to access organizer dashboard</CardDescription>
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
                  placeholder="Enter admin password"
                  className="h-12"
                  autoFocus
                />
              </div>
              <Button type="submit" className="w-full h-12">
                Access Dashboard
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--primary)]/[0.03] via-[var(--background)] to-[var(--accent)]/[0.02]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)] shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center">
                <Image src="/gkls-logo.png" alt="GKLS" width={28} height={28} unoptimized />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">GKLS Organizer Dashboard</h1>
                <p className="text-xs text-white/70">Real-time Event Analytics</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-primary hidden md:flex">
                <Target className="w-3 h-3 mr-1" />
                Organizer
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

          {/* Live Stats Bar */}
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-400 animate-pulse" />
              <span className="text-white text-sm">Live Dashboard</span>
            </div>
            <div className="text-xs text-white/70">
              Last updated: {isMounted ? lastRefresh.toLocaleTimeString() : '--:--:--'}
            </div>
          </div>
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
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-white/90 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Total Registrations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold mb-1">{registrations.length}</div>
                  <p className="text-xs text-white/80">All time attendees</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-white/90 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    24h Growth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold mb-1">+{last24h}</div>
                  <p className="text-xs text-white/80">New in last 24 hours</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-white/90 flex items-center gap-2">
                    <Ticket className="w-4 h-4" />
                    Ticket Types
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold mb-1">{Object.keys(ticketCounts).length}</div>
                  <p className="text-xs text-white/80">Active ticket categories</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-white/90 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    Organizations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold mb-1">{uniqueOrgs}</div>
                  <p className="text-xs text-white/80">Unique companies</p>
                </CardContent>
              </Card>
            </div>

            {/* Registration Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Registration Timeline (Last 7 Days)
                </CardTitle>
                <CardDescription>Daily registration activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {registrationTimeline.map((day, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-12 text-sm font-medium text-muted-foreground">
                        {day.day}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Progress
                            value={(day.count / maxDailyRegistrations) * 100}
                            className="h-8"
                          />
                          <span className="text-sm font-semibold w-8">{day.count}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Ticket Distribution */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Ticket Distribution
                  </CardTitle>
                  <CardDescription>Breakdown by ticket type</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {ticketPercentages.map(({ type, count, percentage }) => (
                    <div key={type} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${ticketColors[type] || 'bg-gray-500'}`} />
                          <span className="font-medium">{type}</span>
                        </div>
                        <span className="text-muted-foreground">{count} ({percentage.toFixed(1)}%)</span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>Manage your event efficiently</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/staff">
                    <Button className="w-full justify-between" variant="outline">
                      View Detailed Registrations
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button className="w-full justify-between" variant="outline" disabled>
                    <span className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Export Full Report
                    </span>
                    <Badge variant="secondary">Soon</Badge>
                  </Button>
                  <Button className="w-full justify-between" variant="outline" disabled>
                    <span className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Send Bulk Email
                    </span>
                    <Badge variant="secondary">Soon</Badge>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Coming Soon Features */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Upcoming Features
                </CardTitle>
                <CardDescription>Powerful tools being built for you</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    {
                      icon: BarChart3,
                      title: "Advanced Analytics",
                      description: "Deep insights into attendee behavior and engagement patterns"
                    },
                    {
                      icon: Mail,
                      title: "Email Campaigns",
                      description: "Automated email notifications and marketing campaigns"
                    },
                    {
                      icon: DollarSign,
                      title: "Payment Processing",
                      description: "Integrated payment gateway for ticket sales"
                    },
                    {
                      icon: Download,
                      title: "Data Export",
                      description: "Export to Excel, PDF, and other formats"
                    },
                    {
                      icon: Users,
                      title: "Attendee Profiles",
                      description: "Detailed profiles with networking capabilities"
                    },
                    {
                      icon: Activity,
                      title: "Live Event Dashboard",
                      description: "Real-time check-ins and session tracking"
                    }
                  ].map((feature, index) => (
                    <Card key={index} className="relative overflow-hidden opacity-75 hover:opacity-100 transition-opacity">
                      <div className="absolute top-2 right-2">
                        <Badge variant="outline" className="text-xs">Coming Soon</Badge>
                      </div>
                      <CardContent className="pt-6">
                        <feature.icon className="w-8 h-8 mb-3 text-primary" />
                        <h3 className="font-semibold mb-2">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* System Info */}
            <Card className="bg-muted/50">
              <CardContent className="py-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <span className="text-muted-foreground">
                      GKLS Registration System v1.0
                    </span>
                    <Badge variant="outline" className="gap-1">
                      <Activity className="w-3 h-3" />
                      Live
                    </Badge>
                  </div>
                  <span className="text-muted-foreground">
                    Powered by Next.js & Vercel
                  </span>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  )
}

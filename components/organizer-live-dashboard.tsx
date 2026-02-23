"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Users, Clock, CheckCircle2, AlertCircle, BarChart3, TrendingUp,
  MapPin, Calendar, Activity, Eye, Upload, Video, FileText,
  Link, Download, Bell, Send, Search, Filter, RefreshCw,
  Thermometer, Zap, MessageSquare, Vote, ChevronRight, Play, X
} from "lucide-react"

interface OrganizerLiveDashboardProps {
  user: any
}

// Mock live data
const mockLiveStats = {
  totalRegistered: 342,
  checkedIn: 287,
  noShow: 55,
  currentlyInSessions: 245,
  networkingArea: 42,
}

// Mock session attendance
const mockSessionAttendance = [
  { id: "1", title: "Opening Keynote", room: "Hall A", capacity: 500, current: 403, peak: 425 },
  { id: "2", title: "5G Panel Discussion", room: "Hall A", capacity: 500, current: 312, peak: 350 },
  { id: "3", title: "IoT Workshop", room: "Room B", capacity: 50, current: 48, peak: 50 },
  { id: "4", title: "AR/VR Demo", room: "Innovation Lab", capacity: 30, current: 28, peak: 30 },
]

// Mock check-in timeline
const mockCheckInTimeline = [
  { time: "07:00", count: 0 },
  { time: "07:30", count: 12 },
  { time: "08:00", count: 45 },
  { time: "08:30", count: 134 },
  { time: "09:00", count: 245 },
  { time: "09:30", count: 278 },
  { time: "10:00", count: 287 },
]

// Mock recent check-ins
const mockRecentCheckIns = [
  { id: "1", name: "Dr. James Brown", time: "10:15", ticketType: "VIP" },
  { id: "2", name: "Sarah Wilson", time: "10:12", ticketType: "Standard" },
  { id: "3", name: "Mike Chen", time: "10:08", ticketType: "Standard" },
  { id: "4", name: "Emily Davis", time: "10:05", ticketType: "Early Bird" },
]

// Mock engagement metrics
const mockEngagement = {
  pollParticipation: 78,
  qaQuestions: 156,
  chatMessages: 1247,
  appActive: 312,
}

// Mock session resources
const mockResources = [
  { id: "1", sessionId: "1", title: "Keynote Slides", type: "pdf", uploaded: true },
  { id: "2", sessionId: "1", title: "Recording", type: "video", uploaded: false },
  { id: "3", sessionId: "2", title: "Panel Slides", type: "pdf", uploaded: true },
  { id: "4", sessionId: "3", title: "Workshop Materials", type: "pdf", uploaded: true },
]

// Mock notifications to send
const mockNotificationTemplates = [
  { id: "1", title: "Session Starting", message: "Session {session} is starting in 15 minutes in {room}" },
  { id: "2", title: "Room Change", message: "Important: {session} has been moved to {room}" },
  { id: "3", title: "Lunch Announcement", message: "Networking lunch is now being served in the Foyer" },
]

export function OrganizerLiveDashboard({ user }: OrganizerLiveDashboardProps) {
  const [activeSection, setActiveSection] = useState("overview")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [selectedSession, setSelectedSession] = useState<any>(null)

  // Simulate live data refresh
  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  // Auto-refresh simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // In real app, would fetch live data
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  const renderOverview = () => (
    <div className="space-y-6 page-enter">
      {/* Live Stats Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)] p-5 text-white stagger-1">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <img src="/gkls-bg-1.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute top-3 right-3 opacity-25">
          <div className="gkls-dots animated">
            <span /><span /><span />
            <span /><span /><span />
            <span /><span /><span />
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <div>
              <h2 className="text-xl font-bold">Live Dashboard</h2>
              <p className="text-white/70 text-sm">Real-time event monitoring</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="glass-dark border-white/20 text-white hover:bg-white/20 rounded-xl" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: CheckCircle2, value: mockLiveStats.checkedIn, label: "Checked In", color: "success", hasProgress: true, progressVal: (mockLiveStats.checkedIn / mockLiveStats.totalRegistered) * 100, sub: `${Math.round((mockLiveStats.checkedIn / mockLiveStats.totalRegistered) * 100)}% of registered` },
          { icon: AlertCircle, value: mockLiveStats.noShow, label: "No-Shows", color: "destructive", hasProgress: false, progressVal: 0, sub: "" },
          { icon: Users, value: mockLiveStats.currentlyInSessions, label: "In Sessions", color: "primary", hasProgress: false, progressVal: 0, sub: "" },
          { icon: Activity, value: mockEngagement.appActive, label: "App Active", color: "accent", hasProgress: false, progressVal: 0, sub: "" },
        ].map((stat, idx) => (
          <Card key={stat.label} className={`card-elevated overflow-hidden stagger-${idx + 2}`}>
            <div className={`h-1 bg-gradient-to-r from-[var(--${stat.color === "destructive" ? "destructive" : stat.color})] to-[var(--${stat.color === "destructive" ? "destructive" : stat.color})]/50`} />
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br from-[var(--${stat.color === "destructive" ? "destructive" : stat.color})]/15 to-[var(--${stat.color === "destructive" ? "destructive" : stat.color})]/5`}>
                  <stat.icon className={`w-5 h-5 text-[var(--${stat.color === "destructive" ? "destructive" : stat.color})]`} />
                </div>
                <div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
              {stat.hasProgress && (
                <>
                  <div className="mt-3 h-2 rounded-full overflow-hidden bg-muted">
                    <div className="h-full rounded-full bg-gradient-to-r from-[var(--success)] to-[var(--primary)]" style={{width: `${stat.progressVal}%`}} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Check-in Timeline Chart */}
      <Card className="card-elevated stagger-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Check-in Timeline</CardTitle>
              <CardDescription>Arrivals throughout the day</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-48 flex items-end gap-2">
            {mockCheckInTimeline.map((point, i) => {
              const height = (point.count / mockLiveStats.checkedIn) * 100
              const isLatest = i === mockCheckInTimeline.length - 1
              return (
                <div key={i} className="flex-1 flex flex-col items-center group">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      isLatest ? "bg-gradient-to-t from-[var(--primary)] to-[var(--accent)]" : "bg-gradient-to-t from-[var(--primary)]/20 to-[var(--primary)]/40 group-hover:from-[var(--primary)]/40 group-hover:to-[var(--primary)]/60"
                    }`}
                    style={{ height: `${Math.max(height, 5)}%` }}
                  />
                  <p className="text-xs text-muted-foreground mt-2">{point.time}</p>
                  <p className="text-xs font-medium">{point.count}</p>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Session Attendance Grid */}
      <Card className="card-elevated overflow-hidden stagger-7">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Live Session Attendance</CardTitle>
                <CardDescription>Real-time room occupancy</CardDescription>
              </div>
            </div>
            <Button variant="outline" size="sm" className="rounded-xl" onClick={() => setActiveSection("sessions")}>
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockSessionAttendance.map(session => {
              const occupancy = (session.current / session.capacity) * 100
              const isNearCapacity = occupancy > 90
              return (
                <div
                  key={session.id}
                  className={`p-4 border rounded-xl hover:bg-[var(--primary)]/5 transition-all ${
                    isNearCapacity ? "border-red-500/50 bg-red-500/5" : ""
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold">{session.title}</p>
                      <p className="text-sm text-muted-foreground">{session.room}</p>
                    </div>
                    {isNearCapacity && (
                      <Badge variant="destructive">Near Capacity</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="h-3 rounded-full overflow-hidden bg-muted">
                        <div className={`h-full rounded-full ${isNearCapacity ? "bg-red-500" : "bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]"}`} style={{width: `${occupancy}%`}} />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{session.current}/{session.capacity}</p>
                      <p className="text-xs text-muted-foreground">Peak: {session.peak}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Engagement Metrics */}
      <Card className="card-elevated">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Engagement Metrics</CardTitle>
              <CardDescription>Live interaction data</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Vote, value: `${mockEngagement.pollParticipation}%`, label: "Poll Participation", gradient: "from-[var(--primary)]/10 to-[var(--accent)]/5" },
              { icon: MessageSquare, value: mockEngagement.qaQuestions, label: "Q&A Questions", gradient: "from-[var(--accent)]/10 to-[var(--primary)]/5" },
              { icon: Zap, value: mockEngagement.chatMessages, label: "Chat Messages", gradient: "from-[var(--secondary)]/10 to-[var(--accent)]/5" },
              { icon: Eye, value: mockEngagement.appActive, label: "Active Users", gradient: "from-[var(--success)]/10 to-[var(--primary)]/5" },
            ].map((metric, idx) => (
              <div key={metric.label} className={`text-center p-4 bg-gradient-to-br ${metric.gradient} rounded-xl card-elevated stagger-${idx + 1}`}>
                <div className="p-2 rounded-xl bg-white/50 inline-block mb-2">
                  <metric.icon className="w-5 h-5 text-[var(--primary)]" />
                </div>
                <p className="text-2xl font-bold">{metric.value}</p>
                <p className="text-xs text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderSessions = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Session Management</CardTitle>
                <CardDescription>Monitor and manage all sessions</CardDescription>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-xl">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockSessionAttendance.map((session, idx) => (
              <div
                key={session.id}
                className={`flex items-center justify-between p-4 border rounded-xl hover:bg-[var(--primary)]/5 transition-all cursor-pointer stagger-${idx + 1}`}
                onClick={() => setSelectedSession(session)}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${
                    session.current === session.capacity ? "bg-gradient-to-br from-red-500/15 to-red-500/5" :
                    session.current > session.capacity * 0.8 ? "bg-gradient-to-br from-yellow-500/15 to-yellow-500/5" : "bg-gradient-to-br from-[var(--success)]/15 to-[var(--success)]/5"
                  }`}>
                    <Users className={`w-5 h-5 ${
                      session.current === session.capacity ? "text-red-500" :
                      session.current > session.capacity * 0.8 ? "text-yellow-500" : "text-[var(--success)]"
                    }`} />
                  </div>
                  <div>
                    <p className="font-semibold">{session.title}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {session.room}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold text-lg">{session.current}</p>
                    <p className="text-xs text-muted-foreground">of {session.capacity}</p>
                  </div>
                  <div className="w-24 h-2 rounded-full overflow-hidden bg-muted">
                    <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" style={{width: `${(session.current / session.capacity) * 100}%`}} />
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Venue Heatmap */}
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Venue Heatmap</CardTitle>
              <CardDescription>Room utilization visualization</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-muted rounded-2xl flex items-center justify-center relative overflow-hidden">
            {/* Simplified heatmap visualization */}
            <div className="absolute inset-4 grid grid-cols-3 grid-rows-2 gap-2">
              <div className="bg-red-500/70 rounded-lg flex items-center justify-center text-white font-bold p-2">
                <div className="text-center">
                  <p className="text-xs">Hall A</p>
                  <p className="text-lg">403</p>
                </div>
              </div>
              <div className="bg-yellow-500/70 rounded-lg flex items-center justify-center text-white font-bold p-2">
                <div className="text-center">
                  <p className="text-xs">Hall B</p>
                  <p className="text-lg">156</p>
                </div>
              </div>
              <div className="bg-green-500/70 rounded-lg flex items-center justify-center text-white font-bold p-2">
                <div className="text-center">
                  <p className="text-xs">Room 101</p>
                  <p className="text-lg">28</p>
                </div>
              </div>
              <div className="bg-yellow-500/70 rounded-lg flex items-center justify-center text-white font-bold p-2">
                <div className="text-center">
                  <p className="text-xs">Room 102</p>
                  <p className="text-lg">45</p>
                </div>
              </div>
              <div className="bg-green-500/70 rounded-lg flex items-center justify-center text-white font-bold p-2 col-span-2">
                <div className="text-center">
                  <p className="text-xs">Foyer</p>
                  <p className="text-lg">42</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-2 right-2 flex items-center gap-2 text-xs bg-white/80 rounded px-2 py-1">
              <span className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded" /> Low</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 bg-yellow-500 rounded" /> Medium</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded" /> High</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderContent = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Content Management</CardTitle>
                <CardDescription>Upload and manage session resources</CardDescription>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockSessionAttendance.map((session, idx) => {
              const resources = mockResources.filter(r => r.sessionId === session.id)
              return (
                <div key={session.id} className={`p-4 border rounded-2xl hover:bg-[var(--primary)]/5 transition-all stagger-${idx + 1}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold">{session.title}</p>
                      <p className="text-sm text-muted-foreground">{session.room}</p>
                    </div>
                    <Button size="sm" className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl text-white">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {resources.map(resource => (
                      <Badge
                        key={resource.id}
                        variant={resource.uploaded ? "default" : "secondary"}
                        className="flex items-center gap-1"
                      >
                        {resource.type === "pdf" && <FileText className="w-3 h-3" />}
                        {resource.type === "video" && <Video className="w-3 h-3" />}
                        {resource.title}
                        {resource.uploaded && <CheckCircle2 className="w-3 h-3 ml-1" />}
                      </Badge>
                    ))}
                    <Badge variant="outline" className="cursor-pointer hover:bg-[var(--primary)]/10 hover:border-[var(--primary)]/30 transition-all">
                      <Link className="w-3 h-3 mr-1" />
                      Add Link
                    </Badge>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Resource Library */}
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Resource Library</CardTitle>
              <CardDescription>All uploaded materials</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockResources.filter(r => r.uploaded).map((resource, idx) => (
              <div key={resource.id} className={`flex items-center justify-between p-3 border rounded-lg hover:bg-[var(--primary)]/5 transition-all stagger-${idx + 1}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-[var(--primary)]/15 to-[var(--accent)]/5">
                    {resource.type === "pdf" && <FileText className="w-4 h-4 text-[var(--primary)]" />}
                    {resource.type === "video" && <Video className="w-4 h-4 text-[var(--primary)]" />}
                  </div>
                  <div>
                    <p className="font-medium">{resource.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {mockSessionAttendance.find(s => s.id === resource.sessionId)?.title}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderNotifications = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Send Notification</CardTitle>
              <CardDescription>Broadcast to all attendees</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Quick Templates</label>
            <div className="flex flex-wrap gap-2">
              {mockNotificationTemplates.map(template => (
                <Button key={template.id} variant="outline" size="sm" className="rounded-xl hover:bg-[var(--primary)]/10 hover:border-[var(--primary)]/30 transition-all">
                  {template.title}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Message</label>
            <textarea
              className="w-full min-h-[100px] rounded-xl border border-input bg-background px-3 py-2 text-sm"
              placeholder="Type your notification message..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Target Audience</label>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-[var(--primary)]/10 hover:border-[var(--primary)]/30 rounded-full transition-all">All Attendees</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-[var(--primary)]/10 hover:border-[var(--primary)]/30 rounded-full transition-all">Checked In Only</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-[var(--primary)]/10 hover:border-[var(--primary)]/30 rounded-full transition-all">VIP Tickets</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-[var(--primary)]/10 hover:border-[var(--primary)]/30 rounded-full transition-all">Specific Session</Badge>
            </div>
          </div>

          <Button className="w-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl text-white">
            <Send className="w-4 h-4 mr-2" />
            Send Notification
          </Button>
        </CardContent>
      </Card>

      {/* Notification History */}
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Recent Notifications</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { time: "09:45", message: "Networking lunch begins at 12:30 in the Foyer", recipients: 287 },
              { time: "08:30", message: "Welcome to GKLS 2025! Opening keynote starts at 09:00 in Hall A", recipients: 245 },
            ].map((notif, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 border rounded-lg bg-[var(--primary)]/3 hover:bg-[var(--primary)]/5 transition-all stagger-${i + 1}`}>
                <div className="p-1.5 rounded-lg bg-gradient-to-br from-[var(--primary)]/15 to-[var(--accent)]/5">
                  <Bell className="w-4 h-4 text-[var(--primary)]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm">{notif.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Sent at {notif.time} • {notif.recipients} recipients
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderAttendees = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Attendee List</CardTitle>
                <CardDescription>All registered attendees</CardDescription>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-xl">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search attendees..." className="pl-10 rounded-xl" />
            </div>
            <Button variant="outline" className="rounded-xl">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-4 mb-4">
            <Badge variant="outline" className="bg-[var(--success)]/10 border-[var(--success)]/30 rounded-full">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              {mockLiveStats.checkedIn} Checked In
            </Badge>
            <Badge variant="outline" className="bg-red-500/10 border-red-500/30 rounded-full">
              <AlertCircle className="w-3 h-3 mr-1" />
              {mockLiveStats.noShow} No-Show
            </Badge>
          </div>

          {/* Recent Check-ins */}
          <div className="space-y-2">
            {mockRecentCheckIns.map((attendee, idx) => (
              <div key={attendee.id} className={`flex items-center justify-between p-3 border rounded-xl hover:bg-[var(--success)]/5 transition-all stagger-${idx + 1}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--success)]/15 to-[var(--primary)]/5 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />
                  </div>
                  <div>
                    <p className="font-medium">{attendee.name}</p>
                    <Badge variant="outline" className="mt-1 rounded-full">{attendee.ticketType}</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[var(--success)]">Checked In</p>
                  <p className="text-xs text-muted-foreground">{attendee.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Section Navigation */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
        {[
          { id: "overview", label: "Live Overview", icon: Activity },
          { id: "sessions", label: "Sessions", icon: Users },
          { id: "content", label: "Content", icon: Upload },
          { id: "notifications", label: "Notifications", icon: Bell },
          { id: "attendees", label: "Attendees", icon: CheckCircle2 },
        ].map(section => (
          <Button
            key={section.id}
            variant={activeSection === section.id ? "default" : "outline"}
            size="sm"
            className={`flex-shrink-0 rounded-full transition-all ${
              activeSection === section.id
                ? "bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] border-0 shadow-md"
                : "hover:border-[var(--primary)]/50"
            }`}
            onClick={() => setActiveSection(section.id)}
          >
            <section.icon className="w-4 h-4 mr-2" />
            {section.label}
          </Button>
        ))}
      </div>

      {/* Section Content */}
      {activeSection === "overview" && renderOverview()}
      {activeSection === "sessions" && renderSessions()}
      {activeSection === "content" && renderContent()}
      {activeSection === "notifications" && renderNotifications()}
      {activeSection === "attendees" && renderAttendees()}
    </div>
  )
}

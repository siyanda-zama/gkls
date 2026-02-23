"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import {
  Users, Clock, CheckCircle2, AlertCircle, QrCode, UserCheck,
  MapPin, Calendar, BarChart3, Search, Filter, ChevronRight,
  ClipboardList, UserPlus, Bell, Eye, Lock, Building2
} from "lucide-react"

interface StaffDashboardProps {
  user: any
}

// Mock data
const mockVolunteers = [
  { id: "1", name: "John Smith", role: "Registration Desk", status: "active", tasksCompleted: 5, totalTasks: 8, phone: "+27 82 123 4567" },
  { id: "2", name: "Sarah Johnson", role: "Hall Monitor", status: "active", tasksCompleted: 3, totalTasks: 6, phone: "+27 83 234 5678" },
  { id: "3", name: "Mike Davis", role: "Technical Support", status: "break", tasksCompleted: 7, totalTasks: 10, phone: "+27 84 345 6789" },
  { id: "4", name: "Emily Wilson", role: "Catering Assistant", status: "offline", tasksCompleted: 0, totalTasks: 4, phone: "+27 85 456 7890" },
]

const mockTasks = [
  { id: "1", title: "Set up registration desks", assignee: "John Smith", status: "completed", priority: "high", dueTime: "08:00" },
  { id: "2", title: "Prepare name badges", assignee: "Sarah Johnson", status: "in-progress", priority: "high", dueTime: "08:30" },
  { id: "3", title: "Check AV equipment in Hall A", assignee: "Mike Davis", status: "completed", priority: "medium", dueTime: "08:45" },
  { id: "4", title: "Coordinate catering setup", assignee: "Emily Wilson", status: "pending", priority: "medium", dueTime: "09:00" },
  { id: "5", title: "Brief volunteer team", assignee: null, status: "pending", priority: "high", dueTime: "07:30" },
]

const mockAttendees = [
  { id: "1", name: "Dr. James Brown", ticketType: "VIP", checkedIn: true, checkInTime: "08:15" },
  { id: "2", name: "Lisa Anderson", ticketType: "Standard", checkedIn: true, checkInTime: "08:22" },
  { id: "3", name: "Peter Chen", ticketType: "Standard", checkedIn: false, checkInTime: null },
  { id: "4", name: "Maria Garcia", ticketType: "Early Bird", checkedIn: true, checkInTime: "08:30" },
]

const mockStats = {
  totalAttendees: 342,
  checkedIn: 187,
  volunteers: 24,
  activeVolunteers: 18,
  tasksCompleted: 45,
  totalTasks: 62,
}

export function StaffDashboard({ user }: StaffDashboardProps) {
  const [activeSection, setActiveSection] = useState("overview")
  const [searchQuery, setSearchQuery] = useState("")

  const renderOverview = () => (
    <div className="space-y-6 page-enter">
      {/* Welcome Banner */}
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
        <div className="gkls-geometric w-20 h-20 bottom-[-10px] right-4 opacity-15" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm">Welcome back,</p>
            <h2 className="text-xl font-bold mt-0.5">{user?.name || "Staff Member"}</h2>
            <p className="text-white/70 text-sm mt-1">Event coordination & management</p>
          </div>
          <div className="glass-dark rounded-xl px-4 py-2">
            <Lock className="w-4 h-4 text-[var(--secondary)] mx-auto mb-1" />
            <p className="text-xs text-white/80">Staff Access</p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="card-elevated overflow-hidden stagger-2">
          <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--primary)]/50" />
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--primary)]/15 to-[var(--primary)]/5">
                <UserCheck className="w-5 h-5 text-[var(--primary)]" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockStats.checkedIn}</p>
                <p className="text-xs text-muted-foreground">Checked In</p>
              </div>
            </div>
            <div className="mt-3 h-2 rounded-full overflow-hidden bg-muted">
              <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" style={{width: `${(mockStats.checkedIn / mockStats.totalAttendees) * 100}%`}} />
            </div>
            <p className="text-xs text-muted-foreground mt-1">of {mockStats.totalAttendees} total</p>
          </CardContent>
        </Card>

        <Card className="card-elevated overflow-hidden stagger-3">
          <div className="h-1 bg-gradient-to-r from-[var(--success)] to-[var(--success)]/50" />
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--success)]/15 to-[var(--success)]/5">
                <Users className="w-5 h-5 text-[var(--success)]" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockStats.activeVolunteers}</p>
                <p className="text-xs text-muted-foreground">Active Volunteers</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">of {mockStats.volunteers} total</p>
          </CardContent>
        </Card>

        <Card className="card-elevated overflow-hidden stagger-4">
          <div className="h-1 bg-gradient-to-r from-[var(--accent)] to-[var(--accent)]/50" />
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--accent)]/15 to-[var(--accent)]/5">
                <ClipboardList className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockStats.tasksCompleted}</p>
                <p className="text-xs text-muted-foreground">Tasks Done</p>
              </div>
            </div>
            <div className="mt-3 h-2 rounded-full overflow-hidden bg-muted">
              <div className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--secondary)]" style={{width: `${(mockStats.tasksCompleted / mockStats.totalTasks) * 100}%`}} />
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated overflow-hidden stagger-5">
          <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--secondary)]/50" />
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-500/15 to-red-500/5">
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockStats.totalAttendees - mockStats.checkedIn}</p>
                <p className="text-xs text-muted-foreground">Not Checked In</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 stagger-6">
        {[
          { icon: QrCode, label: "Check-In Scanner", section: "check-in", gradient: "from-[var(--primary)] to-[var(--accent)]" },
          { icon: Users, label: "Manage Volunteers", section: "volunteers", gradient: "from-[var(--success)] to-[var(--success)]/70" },
          { icon: ClipboardList, label: "Task Assignments", section: "tasks", gradient: "from-[var(--accent)] to-[var(--primary)]" },
          { icon: UserCheck, label: "Attendee List", section: "attendees", gradient: "from-[var(--secondary)] to-[var(--accent)]" },
        ].map((action, idx) => (
          <Button
            key={action.section}
            variant="outline"
            className="h-auto py-5 flex-col rounded-2xl card-elevated interactive-scale border-[var(--border)]"
            onClick={() => setActiveSection(action.section)}
          >
            <div className={`p-2.5 rounded-xl bg-gradient-to-br ${action.gradient} mb-2`}>
              <action.icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium">{action.label}</span>
          </Button>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="card-elevated">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Recent Check-Ins</CardTitle>
              <CardDescription>Latest attendee arrivals</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAttendees.filter(a => a.checkedIn).slice(0, 5).map((attendee, idx) => (
              <div key={attendee.id} className={`flex items-center justify-between p-3 border rounded-xl hover:bg-[var(--success)]/5 transition-colors stagger-${idx + 1}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--success)]/15 to-[var(--success)]/5 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />
                  </div>
                  <div>
                    <p className="font-medium">{attendee.name}</p>
                    <Badge variant="outline" className="text-xs rounded-full mt-0.5">{attendee.ticketType}</Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground font-mono">{attendee.checkInTime}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderVolunteers = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--success)] to-[var(--primary)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Volunteer Management</CardTitle>
                <CardDescription>Monitor and coordinate volunteers</CardDescription>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-[var(--success)] to-[var(--primary)] hover:opacity-90 rounded-xl">
              <UserPlus className="w-4 h-4 mr-2" />
              Add Volunteer
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search */}
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search volunteers..." className="pl-10 rounded-xl border-[var(--border)]" />
            </div>
            <Button variant="outline" className="rounded-xl">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Volunteer List */}
          <div className="space-y-3">
            {mockVolunteers.map((volunteer, idx) => (
              <div key={volunteer.id} className={`flex items-center justify-between p-4 border rounded-xl hover:bg-[var(--success)]/5 transition-all interactive-scale stagger-${Math.min(idx + 1, 6)}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    volunteer.status === "active" ? "bg-gradient-to-br from-[var(--success)]/15 to-[var(--success)]/5" :
                    volunteer.status === "break" ? "bg-gradient-to-br from-[var(--secondary)]/15 to-[var(--secondary)]/5" : "bg-muted"
                  }`}>
                    <Users className={`w-5 h-5 ${
                      volunteer.status === "active" ? "text-[var(--success)]" :
                      volunteer.status === "break" ? "text-[var(--secondary)]" : "text-muted-foreground"
                    }`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{volunteer.name}</p>
                      <Badge variant={
                        volunteer.status === "active" ? "default" :
                        volunteer.status === "break" ? "secondary" : "outline"
                      } className={volunteer.status === "active" ? "bg-[var(--success)]" : ""}>
                        {volunteer.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{volunteer.role}</p>
                    <p className="text-xs text-muted-foreground">{volunteer.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-medium">{volunteer.tasksCompleted}/{volunteer.totalTasks}</p>
                    <p className="text-xs text-muted-foreground">tasks done</p>
                  </div>
                  <div className="w-20 h-2 rounded-full overflow-hidden bg-muted">
                    <div className="h-full rounded-full bg-gradient-to-r from-[var(--success)] to-[var(--primary)]" style={{width: `${(volunteer.tasksCompleted / volunteer.totalTasks) * 100}%`}} />
                  </div>
                  <Button variant="ghost" size="icon">
                    <ChevronRight className="w-4 h-4 text-[var(--primary)]" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderTasks = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--accent)] to-[var(--primary)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Task Assignments</CardTitle>
                <CardDescription>Assign and track volunteer tasks</CardDescription>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] hover:opacity-90 rounded-xl">
              <ClipboardList className="w-4 h-4 mr-2" />
              Create Task
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTasks.map((task, idx) => (
              <div key={task.id} className={`flex items-center justify-between p-4 border rounded-xl transition-all hover:shadow-sm stagger-${Math.min(idx + 1, 6)} ${
                task.status === "completed" ? "bg-[var(--success)]/5 border-[var(--success)]/20" :
                task.status === "in-progress" ? "bg-[var(--primary)]/5 border-[var(--primary)]/20" : "hover:bg-muted/50"
              }`}>
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-xl ${
                    task.status === "completed" ? "bg-gradient-to-br from-[var(--success)]/15 to-[var(--success)]/5" :
                    task.status === "in-progress" ? "bg-gradient-to-br from-[var(--primary)]/15 to-[var(--accent)]/5" : "bg-muted"
                  }`}>
                    {task.status === "completed" ? (
                      <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />
                    ) : task.status === "in-progress" ? (
                      <Clock className="w-5 h-5 text-[var(--primary)]" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{task.title}</p>
                      <Badge variant={task.priority === "high" ? "destructive" : "secondary"} className="rounded-full">
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      {task.assignee ? (
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {task.assignee}
                        </span>
                      ) : (
                        <Badge variant="outline" className="text-xs rounded-full border-[var(--secondary)]/40 text-[var(--secondary)]">Unassigned</Badge>
                      )}
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Due: {task.dueTime}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!task.assignee && (
                    <Button size="sm" className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">Assign</Button>
                  )}
                  <Button variant="ghost" size="icon">
                    <ChevronRight className="w-4 h-4 text-[var(--primary)]" />
                  </Button>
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
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Attendee List</CardTitle>
                <CardDescription>View check-in status</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-[var(--success)]/10 border-[var(--success)]/30 rounded-full">
                <CheckCircle2 className="w-3 h-3 mr-1 text-[var(--success)]" />
                {mockStats.checkedIn} checked in
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search */}
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search attendees..."
                className="pl-10 rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="rounded-xl">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Attendee List */}
          <div className="space-y-2">
            {mockAttendees.map((attendee, idx) => (
              <div key={attendee.id} className={`flex items-center justify-between p-4 border rounded-xl transition-all stagger-${Math.min(idx + 1, 6)} ${
                attendee.checkedIn ? "bg-[var(--success)]/5 border-[var(--success)]/15" : "hover:bg-[var(--primary)]/5"
              }`}>
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    attendee.checkedIn ? "bg-gradient-to-br from-[var(--success)]/15 to-[var(--success)]/5" : "bg-muted"
                  }`}>
                    {attendee.checkedIn ? (
                      <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{attendee.name}</p>
                    <Badge variant="outline" className="mt-1 rounded-full">{attendee.ticketType}</Badge>
                  </div>
                </div>
                <div className="text-right">
                  {attendee.checkedIn ? (
                    <>
                      <p className="text-sm font-medium text-[var(--success)]">Checked In</p>
                      <p className="text-xs text-muted-foreground">{attendee.checkInTime}</p>
                    </>
                  ) : (
                    <Button size="sm" className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">Check In</Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderCheckIn = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>QR Code Scanner</CardTitle>
              <CardDescription>Scan attendee tickets for check-in</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="aspect-square max-w-md mx-auto border-2 border-dashed border-[var(--primary)]/30 rounded-2xl flex flex-col items-center justify-center bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent)]/5 relative overflow-hidden">
            <div className="absolute top-4 right-4 opacity-15">
              <div className="gkls-dots">
                <span /><span /><span />
                <span /><span /><span />
                <span /><span /><span />
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 mb-4">
              <QrCode className="w-16 h-16 text-[var(--primary)]" />
            </div>
            <p className="text-muted-foreground text-center">
              Position QR code within the frame
            </p>
            <Button className="mt-4 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">
              <QrCode className="w-4 h-4 mr-2" />
              Start Scanner
            </Button>
          </div>

          {/* Manual Check-in */}
          <div className="mt-6 pt-6 border-t border-[var(--border)]">
            <p className="text-sm font-medium mb-3">Or search by name/email:</p>
            <div className="flex gap-2">
              <Input placeholder="Enter name or email..." className="flex-1 rounded-xl" />
              <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">Search</Button>
            </div>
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
          { id: "overview", label: "Overview", icon: BarChart3 },
          { id: "check-in", label: "Check-In", icon: QrCode },
          { id: "volunteers", label: "Volunteers", icon: Users },
          { id: "tasks", label: "Tasks", icon: ClipboardList },
          { id: "attendees", label: "Attendees", icon: UserCheck },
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
      {activeSection === "volunteers" && renderVolunteers()}
      {activeSection === "tasks" && renderTasks()}
      {activeSection === "attendees" && renderAttendees()}
      {activeSection === "check-in" && renderCheckIn()}
    </div>
  )
}

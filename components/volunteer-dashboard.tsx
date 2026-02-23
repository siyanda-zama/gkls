"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Clock, CheckCircle2, AlertCircle, MapPin, Calendar,
  ClipboardList, Play, Pause, ChevronRight, Bell, Building2,
  Coffee, Users, Phone, Mail, Info
} from "lucide-react"

interface VolunteerDashboardProps {
  user: any
}

// Mock data for volunteer tasks
const mockMyTasks = [
  {
    id: "1",
    title: "Registration Desk Setup",
    description: "Set up registration desk A with laptops, badge printers, and welcome materials",
    location: "Main Entrance",
    time: "07:30 - 08:30",
    status: "completed",
    priority: "high"
  },
  {
    id: "2",
    title: "Welcome Attendees",
    description: "Greet attendees, verify tickets, and distribute name badges",
    location: "Registration Desk A",
    time: "08:30 - 10:30",
    status: "in-progress",
    priority: "high"
  },
  {
    id: "3",
    title: "Direct to Opening Keynote",
    description: "Guide attendees from registration to Main Hall A for the opening keynote",
    location: "Lobby",
    time: "08:45 - 09:15",
    status: "pending",
    priority: "medium"
  },
  {
    id: "4",
    title: "Break Support",
    description: "Assist with coffee break setup and guide attendees to refreshment area",
    location: "Foyer",
    time: "10:30 - 11:00",
    status: "pending",
    priority: "low"
  },
]

// Mock schedule
const mockSchedule = [
  { time: "07:00", event: "Shift Start", type: "shift" },
  { time: "07:30", event: "Registration Setup", type: "task" },
  { time: "08:30", event: "Welcome Duty", type: "task" },
  { time: "10:30", event: "Break Time", type: "break" },
  { time: "11:00", event: "Session Support", type: "task" },
  { time: "12:30", event: "Lunch Break", type: "break" },
  { time: "13:30", event: "Afternoon Shift", type: "task" },
  { time: "17:00", event: "Shift End", type: "shift" },
]

// Mock venue info
const mockVenueInfo = [
  { name: "Main Hall A", floor: "Ground", capacity: 500, notes: "Keynote sessions" },
  { name: "Hall B", floor: "Ground", capacity: 200, notes: "Breakout sessions" },
  { name: "Room 101", floor: "1st", capacity: 50, notes: "Workshops" },
  { name: "Room 102", floor: "1st", capacity: 50, notes: "Workshops" },
  { name: "Foyer", floor: "Ground", capacity: null, notes: "Refreshments & Networking" },
]

// Mock emergency contacts
const mockContacts = [
  { name: "Event Manager", person: "Sarah Williams", phone: "+27 82 111 2222" },
  { name: "Security", person: "Security Desk", phone: "+27 82 333 4444" },
  { name: "First Aid", person: "Medical Team", phone: "+27 82 555 6666" },
]

export function VolunteerDashboard({ user }: VolunteerDashboardProps) {
  const [activeSection, setActiveSection] = useState("tasks")
  const [expandedTask, setExpandedTask] = useState<string | null>(null)

  const completedTasks = mockMyTasks.filter(t => t.status === "completed").length
  const totalTasks = mockMyTasks.length

  const getCurrentTask = () => {
    return mockMyTasks.find(t => t.status === "in-progress")
  }

  const currentTask = getCurrentTask()

  const handleUpdateTaskStatus = (taskId: string, newStatus: string) => {
    // In real app, would update task status
    alert(`Task ${taskId} updated to ${newStatus}`)
  }

  const renderTasks = () => (
    <div className="space-y-6 page-enter">
      {/* Current Task Highlight */}
      {currentTask && (
        <Card className="overflow-hidden border-[var(--primary)]/30 bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent)]/5 card-elevated stagger-1">
          <div className="h-1.5 bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)]" style={{animation: 'gkls-gradient-shift 3s ease-in-out infinite', backgroundSize: '200% 100%'}} />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <Badge className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] border-0">Currently Active</Badge>
              <span className="text-sm text-muted-foreground font-mono">{currentTask.time}</span>
            </div>
            <CardTitle className="text-xl mt-2">{currentTask.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">{currentTask.description}</p>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1.5 bg-[var(--primary)]/10 px-3 py-1 rounded-full">
                <MapPin className="w-4 h-4 text-[var(--primary)]" />
                {currentTask.location}
              </span>
            </div>
            <div className="flex gap-2 mt-4">
              <Button className="flex-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl" onClick={() => handleUpdateTaskStatus(currentTask.id, "completed")}>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Mark Complete
              </Button>
              <Button variant="outline" className="rounded-xl">
                <Pause className="w-4 h-4 mr-2" />
                Take Break
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Progress */}
      <Card className="card-elevated stagger-2">
        <CardContent className="pt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Today's Progress</span>
            <span className="text-sm font-semibold text-[var(--primary)]">{completedTasks}/{totalTasks} tasks</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden bg-muted">
            <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] transition-all duration-700" style={{width: `${(completedTasks / totalTasks) * 100}%`}} />
          </div>
        </CardContent>
      </Card>

      {/* Task List */}
      <Card>
        <CardHeader>
          <CardTitle>My Tasks</CardTitle>
          <CardDescription>Your assigned tasks for today</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockMyTasks.map(task => (
              <div
                key={task.id}
                className={`p-4 border rounded-xl transition-all cursor-pointer ${
                  task.status === "completed" ? "bg-muted/30 opacity-60" :
                  task.status === "in-progress" ? "border-primary bg-primary/5" : ""
                }`}
                onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg mt-0.5 ${
                      task.status === "completed" ? "bg-chart-3/10" :
                      task.status === "in-progress" ? "bg-primary/10" : "bg-muted"
                    }`}>
                      {task.status === "completed" ? (
                        <CheckCircle2 className="w-4 h-4 text-chart-3" />
                      ) : task.status === "in-progress" ? (
                        <Play className="w-4 h-4 text-primary" />
                      ) : (
                        <Clock className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className={`font-medium ${task.status === "completed" ? "line-through" : ""}`}>
                          {task.title}
                        </p>
                        <Badge variant={
                          task.priority === "high" ? "destructive" :
                          task.priority === "medium" ? "default" : "secondary"
                        } className="text-xs">
                          {task.priority}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {task.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {task.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${
                    expandedTask === task.id ? "rotate-90" : ""
                  }`} />
                </div>

                {/* Expanded Details */}
                {expandedTask === task.id && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm text-muted-foreground mb-4">{task.description}</p>
                    {task.status === "pending" && (
                      <Button size="sm" onClick={(e) => {
                        e.stopPropagation()
                        handleUpdateTaskStatus(task.id, "in-progress")
                      }}>
                        <Play className="w-4 h-4 mr-2" />
                        Start Task
                      </Button>
                    )}
                    {task.status === "in-progress" && (
                      <Button size="sm" onClick={(e) => {
                        e.stopPropagation()
                        handleUpdateTaskStatus(task.id, "completed")
                      }}>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderSchedule = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>My Schedule</CardTitle>
              <CardDescription>Your shift timeline for today</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[39px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)]/30 via-[var(--accent)]/20 to-[var(--border)]" />

            {mockSchedule.map((item, index) => {
              const isCurrentTime = item.time === "08:30" // Mock current time
              return (
                <div key={index} className={`flex items-start gap-4 pb-6 relative stagger-${Math.min(index + 1, 6)}`}>
                  {/* Time */}
                  <div className="w-14 text-right">
                    <span className={`text-sm font-mono ${isCurrentTime ? "font-bold text-[var(--primary)]" : "text-muted-foreground"}`}>
                      {item.time}
                    </span>
                  </div>

                  {/* Dot */}
                  <div className={`w-3 h-3 rounded-full z-10 mt-1.5 transition-all ${
                    item.type === "break" ? "bg-[var(--secondary)]" :
                    item.type === "shift" ? "bg-[var(--success)]" :
                    isCurrentTime ? "bg-[var(--primary)] ring-4 ring-[var(--primary)]/20 scale-125" : "bg-muted-foreground"
                  }`} />

                  {/* Event */}
                  <div className={`flex-1 p-3 rounded-xl transition-colors ${
                    isCurrentTime ? "bg-gradient-to-r from-[var(--primary)]/10 to-[var(--accent)]/5 border border-[var(--primary)]/20" :
                    item.type === "break" ? "bg-[var(--secondary)]/10" : "bg-muted/50 hover:bg-muted/80"
                  }`}>
                    <div className="flex items-center gap-2">
                      {item.type === "break" && <Coffee className="w-4 h-4 text-[var(--secondary)]" />}
                      {item.type === "shift" && <Clock className="w-4 h-4 text-[var(--success)]" />}
                      {item.type === "task" && <ClipboardList className="w-4 h-4 text-[var(--primary)]" />}
                      <span className={`font-medium ${isCurrentTime ? "text-[var(--primary)]" : ""}`}>
                        {item.event}
                      </span>
                      {isCurrentTime && <Badge className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] border-0 ml-2">Now</Badge>}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderVenueInfo = () => (
    <div className="space-y-6 page-enter">
      {/* Venue Map Placeholder */}
      <Card className="card-elevated overflow-hidden stagger-1">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Venue Map</CardTitle>
              <CardDescription>Conference center floor plan</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent)]/5 rounded-xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute top-4 right-4 opacity-20">
              <div className="gkls-dots">
                <span /><span /><span />
                <span /><span /><span />
                <span /><span /><span />
              </div>
            </div>
            <div className="gkls-geometric w-24 h-24 top-[-12px] left-[-12px] opacity-10" />
            <div className="text-center relative z-10">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 inline-block mb-3">
                <Building2 className="w-12 h-12 text-[var(--primary)]" />
              </div>
              <p className="text-muted-foreground">Interactive venue map</p>
              <Button variant="outline" className="mt-4 rounded-xl">View Full Map</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Room Directory */}
      <Card className="card-elevated stagger-2">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Room Directory</CardTitle>
              <CardDescription>Venue locations and capacities</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockVenueInfo.map((room, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{room.name}</p>
                    <p className="text-sm text-muted-foreground">Floor: {room.floor}</p>
                  </div>
                </div>
                <div className="text-right">
                  {room.capacity && (
                    <p className="text-sm">
                      <Users className="w-3 h-3 inline mr-1" />
                      {room.capacity}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">{room.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card>
        <CardHeader>
          <CardTitle>Emergency Contacts</CardTitle>
          <CardDescription>Important contacts for volunteers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockContacts.map((contact, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-xl">
                <div>
                  <p className="font-medium">{contact.name}</p>
                  <p className="text-sm text-muted-foreground">{contact.person}</p>
                </div>
                <Button variant="outline" size="sm">
                  <Phone className="w-4 h-4 mr-2" />
                  {contact.phone}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)] p-5 text-white stagger-1">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <img src="/gkls-bg-2.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute top-3 right-3 opacity-25">
          <div className="gkls-dots animated">
            <span /><span /><span />
            <span /><span /><span />
            <span /><span /><span />
          </div>
        </div>
        <div className="gkls-geometric w-16 h-16 bottom-[-8px] right-8 opacity-15" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm">Welcome back,</p>
            <h2 className="text-xl font-bold mt-0.5">{user?.name || "Volunteer"}</h2>
            <p className="text-white/70 text-sm mt-1">
              Today's shift: 07:00 - 17:00
            </p>
          </div>
          <div className="glass-dark rounded-xl px-4 py-3 text-center">
            <p className="text-2xl font-bold text-[var(--secondary)]">{completedTasks}/{totalTasks}</p>
            <p className="text-xs text-white/80">Tasks</p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
      </div>

      {/* Section Navigation */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide stagger-2">
        {[
          { id: "tasks", label: "My Tasks", icon: ClipboardList },
          { id: "schedule", label: "Schedule", icon: Calendar },
          { id: "venue", label: "Venue Info", icon: Building2 },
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
      {activeSection === "tasks" && renderTasks()}
      {activeSection === "schedule" && renderSchedule()}
      {activeSection === "venue" && renderVenueInfo()}
    </div>
  )
}

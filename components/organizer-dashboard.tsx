"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// Progress replaced with custom gradient bars
import {
  Calendar, Settings, Users, Ticket, Mic2, Clock, MapPin,
  Plus, Edit, Trash2, Eye, Upload, DollarSign, Image,
  FileText, Link, ChevronRight, BarChart3, CheckCircle2,
  AlertCircle, Globe, Mail, Send, UserPlus, GripVertical,
  Building2, Bed, Coffee, Star, Tag
} from "lucide-react"

interface OrganizerDashboardProps {
  user: any
  onNavigate?: (section: string) => void
}

// Mock data for events
const mockEvents = [
  {
    id: "1",
    name: "GKLS 2025",
    date: "2025-09-15",
    endDate: "2025-09-17",
    location: "Cape Town ICC",
    status: "published",
    registrations: 342,
    capacity: 500,
    revenue: 125000,
    image: "/event-cover.jpg"
  },
  {
    id: "2",
    name: "Tech Summit 2025",
    date: "2025-11-20",
    endDate: "2025-11-21",
    location: "Johannesburg Convention Center",
    status: "draft",
    registrations: 0,
    capacity: 300,
    revenue: 0,
    image: null
  }
]

// Mock ticket types
const mockTicketTypes = [
  { id: "1", name: "Early Bird", price: 2500, sold: 150, limit: 200, active: false },
  { id: "2", name: "Standard", price: 3500, sold: 142, limit: 250, active: true },
  { id: "3", name: "VIP", price: 7500, sold: 50, limit: 50, active: true },
]

// Mock speakers
const mockSpeakers = [
  { id: "1", name: "Dr. Sarah Chen", role: "Keynote Speaker", topic: "Future of 6G", photo: "/speaker1.jpg", confirmed: true },
  { id: "2", name: "Prof. Michael Kim", role: "Panelist", topic: "5G Network Optimization", photo: "/speaker2.jpg", confirmed: true },
  { id: "3", name: "Jane Smith", role: "Workshop Lead", topic: "IoT Security", photo: "/speaker3.jpg", confirmed: false },
]

// Mock agenda/sessions
const mockSessions = [
  { id: "1", title: "Opening Keynote", time: "09:00", duration: 60, room: "Hall A", speaker: "Dr. Sarah Chen", track: "Main" },
  { id: "2", title: "5G Panel Discussion", time: "10:30", duration: 90, room: "Hall A", speaker: "Panel", track: "Main" },
  { id: "3", title: "IoT Workshop", time: "10:30", duration: 120, room: "Room B", speaker: "Jane Smith", track: "Workshop" },
  { id: "4", title: "Networking Lunch", time: "12:30", duration: 60, room: "Foyer", speaker: null, track: "Break" },
]

// Mock accommodation options
const mockAccommodation = [
  { id: "1", name: "Standard Room", price: 1500, perNight: true, available: 45, total: 50 },
  { id: "2", name: "Deluxe Room", price: 2500, perNight: true, available: 20, total: 30 },
  { id: "3", name: "Suite", price: 4500, perNight: true, available: 5, total: 10 },
]

// Mock custom fields for registration
const mockCustomFields = [
  { id: "1", label: "Dietary Requirements", type: "select", options: ["None", "Vegetarian", "Vegan", "Halal", "Kosher"], required: true },
  { id: "2", label: "T-Shirt Size", type: "select", options: ["S", "M", "L", "XL", "XXL"], required: false },
  { id: "3", label: "Company Name", type: "text", required: true },
  { id: "4", label: "Special Requests", type: "textarea", required: false },
]

export function OrganizerDashboard({ user, onNavigate }: OrganizerDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedEvent, setSelectedEvent] = useState(mockEvents[0])
  const [isCreatingEvent, setIsCreatingEvent] = useState(false)
  const [isPreviewMode, setIsPreviewMode] = useState(false)

  // Form states
  const [eventForm, setEventForm] = useState({
    name: "",
    date: "",
    endDate: "",
    location: "",
    description: "",
    image: null as string | null
  })

  const handleCreateEvent = () => {
    setIsCreatingEvent(true)
    setActiveTab("event-details")
  }

  const handlePublishEvent = () => {
    // Simulate publishing
    alert("Event published successfully! Attendees can now register.")
  }

  const renderOverview = () => (
    <div className="space-y-6 page-enter">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)] p-6 text-white stagger-1">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <img src="/gkls-bg-1.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute top-4 right-4 opacity-25">
          <div className="gkls-dots animated">
            <span /><span /><span />
            <span /><span /><span />
            <span /><span /><span />
          </div>
        </div>
        <div className="gkls-geometric w-24 h-24 bottom-[-12px] right-12 opacity-15" />
        <div className="gkls-geometric w-16 h-16 top-[-8px] left-[-8px] opacity-10" />
        <div className="relative z-10">
          <p className="text-white/80 text-sm">Welcome back,</p>
          <h2 className="text-2xl font-bold mt-0.5">{user?.name || "Organizer"}</h2>
          <p className="text-white/70 text-sm mt-1">Event Management Dashboard</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Users, value: selectedEvent.registrations, label: "Registrations", color: "primary", gradient: "from-[var(--primary)] to-[var(--primary)]/50" },
          { icon: DollarSign, value: `R${selectedEvent.revenue.toLocaleString()}`, label: "Revenue", color: "secondary", gradient: "from-[var(--secondary)] to-[var(--secondary)]/50" },
          { icon: Ticket, value: mockTicketTypes.reduce((a, t) => a + t.sold, 0), label: "Tickets Sold", color: "accent", gradient: "from-[var(--accent)] to-[var(--accent)]/50" },
          { icon: Mic2, value: mockSpeakers.length, label: "Speakers", color: "success", gradient: "from-[var(--success)] to-[var(--success)]/50" },
        ].map((stat, idx) => (
          <Card key={stat.label} className={`card-elevated overflow-hidden stagger-${idx + 2}`}>
            <div className={`h-1 bg-gradient-to-r ${stat.gradient}`} />
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br from-[var(--${stat.color})]/15 to-[var(--${stat.color})]/5`}>
                  <stat.icon className={`w-5 h-5 text-[var(--${stat.color})]`} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Event Selector */}
      <Card className="card-elevated stagger-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Your Events</CardTitle>
                <CardDescription>Manage and create events</CardDescription>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl" onClick={handleCreateEvent}>
              <Plus className="w-4 h-4 mr-2" />
              Create Event
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockEvents.map((event, idx) => (
              <div
                key={event.id}
                className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all interactive-scale ${
                  selectedEvent.id === event.id ? "border-[var(--primary)] bg-gradient-to-r from-[var(--primary)]/5 to-[var(--accent)]/5 shadow-md" : "hover:bg-muted/50"
                }`}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden relative">
                    {event.image ? (
                      <img src={event.image} alt={event.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-[var(--primary)]" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold">{event.name}</h3>
                    <p className="text-sm text-muted-foreground">{event.date} • {event.location}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <Badge variant={event.status === "published" ? "default" : "secondary"} className={event.status === "published" ? "bg-[var(--success)]" : ""}>
                        {event.status === "published" ? <CheckCircle2 className="w-3 h-3 mr-1" /> : <Edit className="w-3 h-3 mr-1" />}
                        {event.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{event.registrations}/{event.capacity} registered</span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[var(--secondary)]" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Ticket, label: "Manage Tickets", tab: "tickets", gradient: "from-[var(--primary)] to-[var(--accent)]" },
          { icon: Mic2, label: "Manage Speakers", tab: "speakers", gradient: "from-[var(--accent)] to-[var(--primary)]" },
          { icon: Clock, label: "Edit Agenda", tab: "agenda", gradient: "from-[var(--secondary)] to-[var(--accent)]" },
          { icon: BarChart3, label: "View Analytics", tab: "analytics", gradient: "from-[var(--success)] to-[var(--primary)]" },
        ].map((action, idx) => (
          <Button
            key={action.tab}
            variant="outline"
            className={`h-auto py-5 flex-col rounded-2xl card-elevated interactive-scale border-[var(--border)] stagger-${idx + 1}`}
            onClick={() => action.tab === "analytics" ? onNavigate?.("analytics") : setActiveTab(action.tab)}
          >
            <div className={`p-2.5 rounded-xl bg-gradient-to-br ${action.gradient} mb-2`}>
              <action.icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium">{action.label}</span>
          </Button>
        ))}
      </div>
    </div>
  )

  const renderEventForm = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>{isCreatingEvent ? "Create New Event" : "Edit Event"}</CardTitle>
              <CardDescription>Fill in the event details below</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="event-name">Event Name</Label>
              <Input
                id="event-name"
                className="rounded-xl"
                placeholder="Enter event name"
                value={eventForm.name || selectedEvent?.name}
                onChange={(e) => setEventForm({...eventForm, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-location">Location</Label>
              <Input
                id="event-location"
                className="rounded-xl"
                placeholder="Enter venue"
                value={eventForm.location || selectedEvent?.location}
                onChange={(e) => setEventForm({...eventForm, location: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-start">Start Date</Label>
              <Input
                id="event-start"
                className="rounded-xl"
                type="date"
                value={eventForm.date || selectedEvent?.date}
                onChange={(e) => setEventForm({...eventForm, date: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-end">End Date</Label>
              <Input
                id="event-end"
                className="rounded-xl"
                type="date"
                value={eventForm.endDate || selectedEvent?.endDate}
                onChange={(e) => setEventForm({...eventForm, endDate: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="event-description">Description</Label>
            <textarea
              id="event-description"
              className="w-full min-h-[120px] rounded-xl border border-input bg-background px-3 py-2 text-sm"
              placeholder="Describe your event..."
              value={eventForm.description}
              onChange={(e) => setEventForm({...eventForm, description: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label>Event Cover Image</Label>
            <div className="border-2 border-dashed border-[var(--primary)]/30 bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent)]/5 rounded-2xl p-8 text-center hover:from-[var(--primary)]/10 hover:to-[var(--accent)]/10 cursor-pointer transition-all">
              <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--primary)]/15 to-[var(--accent)]/15 w-fit mx-auto mb-3">
                <Upload className="w-8 h-8 text-[var(--primary)]" />
              </div>
              <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" className="rounded-xl" onClick={() => setActiveTab("overview")}>Cancel</Button>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl" onClick={() => setIsPreviewMode(true)}>
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Save Event
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )

  const renderTickets = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden stagger-1">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Ticket Types</CardTitle>
                <CardDescription>Configure pricing and availability</CardDescription>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Add Ticket Type
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockTicketTypes.map((ticket, idx) => (
              <div key={ticket.id} className={`flex items-center justify-between p-4 border rounded-xl transition-all hover:bg-[var(--primary)]/5 hover:border-[var(--primary)]/20 stagger-${idx + 2}`}>
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-xl ${ticket.active ? "bg-gradient-to-br from-[var(--primary)]/15 to-[var(--accent)]/15" : "bg-muted"}`}>
                    <Ticket className={`w-5 h-5 ${ticket.active ? "text-[var(--primary)]" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{ticket.name}</h3>
                      {!ticket.active && <Badge variant="secondary">Ended</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">R{ticket.price.toLocaleString()} per ticket</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-semibold">{ticket.sold}/{ticket.limit}</p>
                    <p className="text-xs text-muted-foreground">sold</p>
                  </div>
                  <div className="w-24 h-2 rounded-full overflow-hidden bg-muted">
                    <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" style={{width: `${(ticket.sold / ticket.limit) * 100}%`}} />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Early Bird Settings */}
      <Card className="card-elevated overflow-hidden stagger-5">
        <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Early Bird Pricing</CardTitle>
              <CardDescription>Set up promotional pricing periods</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 border rounded-xl bg-gradient-to-r from-[var(--secondary)]/5 to-[var(--accent)]/5 border-[var(--secondary)]/20 hover:from-[var(--secondary)]/10 hover:to-[var(--accent)]/10 transition-all">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--secondary)]/20 to-[var(--accent)]/10">
                <Tag className="w-5 h-5 text-[var(--secondary)]" />
              </div>
              <div>
                <p className="font-medium">Early Bird Active</p>
                <p className="text-sm text-muted-foreground">20% discount until Aug 15, 2025</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="rounded-xl border-[var(--secondary)]/30 hover:bg-[var(--secondary)]/10">Edit</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderAccommodation = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden stagger-1">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Accommodation Options</CardTitle>
                <CardDescription>Manage room types and availability</CardDescription>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Add Room Type
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockAccommodation.map((room, idx) => (
              <div key={room.id} className={`flex items-center justify-between p-4 border rounded-xl transition-all hover:bg-[var(--primary)]/5 hover:border-[var(--primary)]/20 stagger-${idx + 2}`}>
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--primary)]/15 to-[var(--accent)]/15">
                    <Bed className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{room.name}</h3>
                    <p className="text-sm text-muted-foreground">R{room.price.toLocaleString()}/night</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-semibold">{room.available}/{room.total}</p>
                    <p className="text-xs text-muted-foreground">available</p>
                  </div>
                  <div className="w-24 h-2 rounded-full overflow-hidden bg-muted">
                    <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" style={{width: `${((room.total - room.available) / room.total) * 100}%`}} />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderSpeakers = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden stagger-1">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Speaker Management</CardTitle>
                <CardDescription>Add and manage event speakers</CardDescription>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">
              <UserPlus className="w-4 h-4 mr-2" />
              Add Speaker
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockSpeakers.map((speaker, idx) => (
              <div key={speaker.id} className={`flex items-start gap-4 p-4 border border-[var(--border)] rounded-2xl transition-all hover:bg-[var(--primary)]/5 hover:border-[var(--primary)]/20 hover:shadow-md stagger-${idx + 2}`}>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--primary)]/15 to-[var(--accent)]/15 flex items-center justify-center ring-2 ring-[var(--primary)]/10">
                  <Mic2 className="w-6 h-6 text-[var(--primary)]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{speaker.name}</h3>
                    {speaker.confirmed ? (
                      <Badge className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] text-white border-0">Confirmed</Badge>
                    ) : (
                      <Badge variant="secondary">Pending</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{speaker.role}</p>
                  <p className="text-sm mt-1">{speaker.topic}</p>
                  <div className="flex gap-2 mt-3">
                    <Button variant="outline" size="sm" className="rounded-xl">Edit Profile</Button>
                    <Button variant="ghost" size="sm" className="rounded-xl">
                      <Link className="w-4 h-4 mr-1" />
                      Social
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderAgenda = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden stagger-1">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Event Agenda</CardTitle>
                <CardDescription>Build your event schedule</CardDescription>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Add Session
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockSessions.map((session, index) => (
              <div key={session.id} className={`flex items-center gap-3 p-4 border rounded-xl group hover:bg-[var(--primary)]/5 hover:border-[var(--primary)]/20 transition-all stagger-${index + 2}`}>
                <div className="cursor-move opacity-0 group-hover:opacity-100 transition-opacity">
                  <GripVertical className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="w-20 text-center p-2 rounded-xl bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/5">
                  <p className="font-mono font-semibold text-[var(--primary)]">{session.time}</p>
                  <p className="text-xs text-muted-foreground">{session.duration}min</p>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{session.title}</h3>
                    <Badge variant="outline" className={`text-xs rounded-full ${
                      session.track === "Main" ? "border-[var(--primary)]/40 text-[var(--primary)] bg-[var(--primary)]/5" :
                      session.track === "Workshop" ? "border-[var(--accent)]/40 text-[var(--accent)] bg-[var(--accent)]/5" :
                      "border-[var(--secondary)]/40 text-[var(--secondary)] bg-[var(--secondary)]/5"
                    }`}>{session.track}</Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {session.room}
                    </span>
                    {session.speaker && (
                      <span className="flex items-center gap-1">
                        <Mic2 className="w-3 h-3" />
                        {session.speaker}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderCustomFields = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated overflow-hidden stagger-1">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Registration Form Fields</CardTitle>
                <CardDescription>Customize the attendee registration form</CardDescription>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Add Field
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* Default fields */}
            <div className="p-4 border rounded-xl bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent)]/5 border-[var(--primary)]/15 stagger-2">
              <p className="text-sm font-medium text-[var(--primary)] mb-3">Default Fields (cannot be removed)</p>
              <div className="grid grid-cols-2 gap-2">
                <Badge variant="outline" className="border-[var(--primary)]/30 bg-[var(--primary)]/5 text-[var(--primary)]">Full Name</Badge>
                <Badge variant="outline" className="border-[var(--primary)]/30 bg-[var(--primary)]/5 text-[var(--primary)]">Email</Badge>
                <Badge variant="outline" className="border-[var(--primary)]/30 bg-[var(--primary)]/5 text-[var(--primary)]">Phone Number</Badge>
              </div>
            </div>

            {/* Custom fields */}
            {mockCustomFields.map((field, idx) => (
              <div key={field.id} className={`flex items-center justify-between p-4 border rounded-xl group hover:bg-[var(--primary)]/5 hover:border-[var(--primary)]/20 transition-all stagger-${idx + 3}`}>
                <div className="flex items-center gap-3">
                  <GripVertical className="w-4 h-4 text-muted-foreground cursor-move" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{field.label}</p>
                      {field.required && <Badge variant="secondary" className="text-xs bg-[var(--primary)]/10 text-[var(--primary)] border-0">Required</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">Type: {field.type}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderPreview = () => (
    <div className="space-y-6 page-enter">
      <Card className="card-elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <div>
                <CardTitle>Event Page Preview</CardTitle>
                <CardDescription>This is how attendees will see your event</CardDescription>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-xl" onClick={() => setIsPreviewMode(false)}>
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl" onClick={handlePublishEvent}>
                <Globe className="w-4 h-4 mr-2" />
                Publish Event
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Preview mockup */}
          <div className="border rounded-2xl overflow-hidden shadow-lg">
            <div className="h-56 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)]" />
              <img src="/gkls-bg-2.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute top-4 right-4 opacity-30">
                <div className="gkls-dots">
                  <span /><span /><span />
                  <span /><span /><span />
                  <span /><span /><span />
                </div>
              </div>
              <div className="gkls-geometric w-20 h-20 top-[-10px] left-4 opacity-15" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <h1 className="text-3xl font-bold drop-shadow-lg">{selectedEvent.name}</h1>
                  <p className="mt-2 text-white/90">{selectedEvent.date} • {selectedEvent.location}</p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
            </div>
            <div className="p-6">
              <div className="prose max-w-none">
                <p className="text-muted-foreground">
                  Join us for an exciting conference featuring industry leaders and innovative discussions
                  about the future of technology and telecommunications.
                </p>
              </div>
              <div className="mt-6 flex gap-4">
                <Button size="lg" className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl">Register Now</Button>
                <Button variant="outline" size="lg" className="rounded-xl">View Schedule</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
        {[
          { id: "overview", label: "Overview", icon: BarChart3 },
          { id: "event-details", label: "Event Details", icon: Calendar },
          { id: "tickets", label: "Tickets", icon: Ticket },
          { id: "accommodation", label: "Accommodation", icon: Bed },
          { id: "speakers", label: "Speakers", icon: Mic2 },
          { id: "agenda", label: "Agenda", icon: Clock },
          { id: "form-fields", label: "Registration Form", icon: FileText },
          { id: "preview", label: "Preview", icon: Eye },
        ].map(tab => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "outline"}
            size="sm"
            className={`flex-shrink-0 rounded-full transition-all ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] border-0 shadow-md"
                : "hover:border-[var(--primary)]/50"
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && renderOverview()}
      {activeTab === "event-details" && renderEventForm()}
      {activeTab === "tickets" && renderTickets()}
      {activeTab === "accommodation" && renderAccommodation()}
      {activeTab === "speakers" && renderSpeakers()}
      {activeTab === "agenda" && renderAgenda()}
      {activeTab === "form-fields" && renderCustomFields()}
      {activeTab === "preview" && renderPreview()}
    </div>
  )
}

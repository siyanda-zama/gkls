"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Calendar, MapPin, Clock, Users, Ticket, Search, Filter,
  Star, ChevronRight, CheckCircle2, QrCode, CreditCard,
  Building2, Bed, Coffee, Plus, Minus, ArrowRight, ArrowLeft,
  Mail, Phone, User, Briefcase, Share2, Heart, Bell,
  MessageSquare, ThumbsUp, Send, Vote, BarChart3,
  Play, Pause, Map, Navigation, Compass
} from "lucide-react"

interface AttendeeDashboardProps {
  user: any
  onNavigate?: (section: string) => void
}

// Mock events for discovery
const mockEvents = [
  {
    id: "1",
    name: "GKLS 2025",
    date: "Sep 15-17, 2025",
    location: "Cape Town ICC",
    image: "/event1.jpg",
    price: 2500,
    category: "Technology",
    attendees: 342,
    rating: 4.8,
    featured: true,
    description: "The premier Global Kingdom Leadership Summit featuring world-class speakers and leadership insights."
  },
  {
    id: "2",
    name: "Church Leadership Summit",
    date: "Oct 5-6, 2025",
    location: "Johannesburg",
    image: "/event2.jpg",
    price: 1500,
    category: "Leadership",
    attendees: 180,
    rating: 4.9,
    featured: false,
    description: "A gathering of church leaders to discuss modern ministry challenges and opportunities."
  },
  {
    id: "3",
    name: "Youth Conference 2025",
    date: "Nov 12-14, 2025",
    location: "Durban Convention Center",
    image: "/event3.jpg",
    price: 800,
    category: "Youth",
    attendees: 500,
    rating: 4.7,
    featured: true,
    description: "An energizing conference for young people featuring worship, teaching, and networking."
  },
]

// Mock ticket types
const mockTicketTypes = [
  { id: "1", name: "Early Bird", price: 2500, description: "Limited availability - Book early and save!", available: true },
  { id: "2", name: "Standard", price: 3500, description: "Full conference access", available: true },
  { id: "3", name: "VIP", price: 7500, description: "Premium seating, exclusive networking events, swag bag", available: true },
  { id: "4", name: "Student", price: 1500, description: "Valid student ID required", available: true },
]

// Mock accommodation
const mockAccommodation = [
  { id: "1", name: "Standard Room", price: 1500, perNight: true, available: true },
  { id: "2", name: "Deluxe Room", price: 2500, perNight: true, available: true },
  { id: "3", name: "Suite", price: 4500, perNight: true, available: false },
]

// Mock agenda sessions
const mockSessions = [
  {
    id: "1",
    title: "Opening Keynote: Future of 6G",
    time: "09:00 - 10:00",
    date: "Sep 15",
    room: "Main Hall A",
    speaker: "Dr. Sarah Chen",
    track: "Main",
    description: "Explore the latest developments in 6G technology and its potential impact on telecommunications.",
    isLive: true,
    attendees: 403
  },
  {
    id: "2",
    title: "5G Network Optimization Panel",
    time: "10:30 - 12:00",
    date: "Sep 15",
    room: "Hall A",
    speaker: "Panel Discussion",
    track: "Technical",
    description: "Industry experts discuss best practices for optimizing 5G networks.",
    isLive: false,
    attendees: 215
  },
  {
    id: "3",
    title: "IoT Security Workshop",
    time: "10:30 - 12:30",
    date: "Sep 15",
    room: "Room B",
    speaker: "Jane Smith",
    track: "Workshop",
    description: "Hands-on workshop covering IoT security fundamentals and best practices.",
    isLive: false,
    attendees: 45
  },
  {
    id: "4",
    title: "AR/VR in Telecommunications",
    time: "14:00 - 15:30",
    date: "Sep 15",
    room: "Innovation Lab",
    speaker: "Prof. Michael Kim",
    track: "Innovation",
    description: "Discover how AR and VR are transforming the telecommunications industry.",
    isLive: false,
    attendees: 156
  },
]

// Mock polls
const mockPolls = [
  {
    id: "1",
    question: "Which topic are you most interested in?",
    options: [
      { id: "a", text: "5G Networks", votes: 145 },
      { id: "b", text: "IoT & Edge Computing", votes: 98 },
      { id: "c", text: "AI & Machine Learning", votes: 187 },
      { id: "d", text: "Cybersecurity", votes: 76 },
    ],
    totalVotes: 506,
    active: true,
    sessionId: "1"
  }
]

// Mock Q&A
const mockQuestions = [
  { id: "1", user: "John D.", question: "What are the key challenges in 6G development?", upvotes: 24, answered: false },
  { id: "2", user: "Sarah M.", question: "How will 6G differ from current 5G implementations?", upvotes: 18, answered: true },
  { id: "3", user: "Mike K.", question: "What timeline are we looking at for 6G adoption?", upvotes: 12, answered: false },
]

// Mock notifications
const mockNotifications = [
  { id: "1", type: "reminder", message: "Session starting in 15 minutes: Opening Keynote", time: "08:45" },
  { id: "2", type: "change", message: "Room change: IoT Workshop moved to Room C", time: "09:30" },
  { id: "3", type: "announcement", message: "Networking lunch begins at 12:30 in the Foyer", time: "12:00" },
]

export function AttendeeDashboard({ user, onNavigate }: AttendeeDashboardProps) {
  const [currentView, setCurrentView] = useState("discover") // discover, event-details, register, checkout, confirmation, my-event
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  const [selectedTickets, setSelectedTickets] = useState<{[key: string]: number}>({})
  const [selectedAccommodation, setSelectedAccommodation] = useState<string | null>(null)
  const [accommodationNights, setAccommodationNights] = useState(2)
  const [mySchedule, setMySchedule] = useState<string[]>(["1", "2"]) // Session IDs in personal schedule
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState<string | null>(null)
  const [activeSessionTab, setActiveSessionTab] = useState("agenda")
  const [showNotifications, setShowNotifications] = useState(false)

  // Registration form state
  const [registrationForm, setRegistrationForm] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    company: "",
    dietaryRequirements: "",
    specialRequests: ""
  })

  // Simulated QR code data
  const generateQRData = () => {
    return `GKLS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`
  }

  const [ticketQR] = useState(generateQRData())

  const calculateTotal = () => {
    let total = 0
    Object.entries(selectedTickets).forEach(([ticketId, qty]) => {
      const ticket = mockTicketTypes.find(t => t.id === ticketId)
      if (ticket) total += ticket.price * qty
    })
    if (selectedAccommodation) {
      const room = mockAccommodation.find(a => a.id === selectedAccommodation)
      if (room) total += room.price * accommodationNights
    }
    return total
  }

  const handleViewEvent = (event: any) => {
    setSelectedEvent(event)
    setCurrentView("event-details")
  }

  const handleStartRegistration = () => {
    setCurrentView("register")
  }

  const handleProceedToCheckout = () => {
    setCurrentView("checkout")
  }

  const handleCompletePayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      setCurrentView("confirmation")
    }, 1500)
  }

  const handleGoToMyEvent = () => {
    setCurrentView("my-event")
  }

  const toggleSessionInSchedule = (sessionId: string) => {
    setMySchedule(prev =>
      prev.includes(sessionId)
        ? prev.filter(id => id !== sessionId)
        : [...prev, sessionId]
    )
  }

  // RENDER: Event Discovery
  const renderDiscovery = () => (
    <div className="space-y-6 page-enter">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)] p-5 text-white stagger-1">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img src="/gkls-bg-2.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute top-3 right-3 opacity-30">
          <div className="gkls-dots animated">
            <span /><span /><span />
            <span /><span /><span />
            <span /><span /><span />
          </div>
        </div>
        <div className="gkls-geometric w-20 h-20 top-[-10px] right-8 opacity-20" />
        <div className="relative z-10">
          <p className="text-white/80 text-sm">Welcome, {user?.name || "Delegate"}</p>
          <h2 className="text-xl font-bold mt-1">Discover Events</h2>
          <p className="text-white/70 text-sm mt-1">Find your next kingdom experience</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
      </div>

      {/* Search & Filter */}
      <div className="flex gap-2 stagger-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search events..."
            className="pl-10 rounded-xl border-[var(--border)] focus:border-[var(--primary)] transition-colors"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="rounded-xl">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide stagger-3">
        {["All", "Technology", "Leadership", "Youth", "Worship", "Conference"].map(cat => (
          <Button
            key={cat}
            variant={filterCategory === cat || (cat === "All" && !filterCategory) ? "default" : "outline"}
            size="sm"
            className={`rounded-full flex-shrink-0 transition-all ${
              filterCategory === cat || (cat === "All" && !filterCategory)
                ? "bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] border-0 shadow-md"
                : "hover:border-[var(--primary)]/50"
            }`}
            onClick={() => setFilterCategory(cat === "All" ? null : cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Featured Events */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="gold-accent-line w-8 rounded-full" />
          <h2 className="text-lg font-semibold">Featured Events</h2>
        </div>
        <div className="space-y-4">
          {mockEvents.filter(e => e.featured).map((event, idx) => (
            <Card key={event.id} className={`overflow-hidden cursor-pointer card-elevated interactive-scale stagger-${idx + 3}`} onClick={() => handleViewEvent(event)}>
              <div className="h-44 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)]" />
                <img src="/gkls-bg-1.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 opacity-40">
                  <div className="gkls-dots">
                    <span /><span /><span />
                    <span /><span /><span />
                    <span /><span /><span />
                  </div>
                </div>
                <div className="gkls-geometric w-16 h-16 top-[-8px] left-4 opacity-20" />
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge className="bg-[var(--secondary)] text-[var(--secondary-foreground)] mb-2">{event.category}</Badge>
                  <h3 className="font-bold text-lg text-white drop-shadow-md">{event.name}</h3>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
              </div>
              <CardContent className="pt-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[var(--primary)]" />
                      {event.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                      {event.location}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg gradient-text">R{event.price.toLocaleString()}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="w-3 h-3 fill-[var(--secondary)] text-[var(--secondary)]" />
                      {event.rating}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* All Events */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="gold-accent-line w-8 rounded-full" />
          <h2 className="text-lg font-semibold">All Events</h2>
        </div>
        <div className="space-y-3">
          {mockEvents.map((event, idx) => (
            <div
              key={event.id}
              className={`flex items-center gap-4 p-4 border rounded-2xl cursor-pointer card-elevated interactive-scale stagger-${idx + 1}`}
              onClick={() => handleViewEvent(event)}
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] opacity-10" />
                <Calendar className="w-6 h-6 text-[var(--primary)] relative z-10" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{event.name}</h3>
                <p className="text-sm text-muted-foreground">{event.date} • {event.location}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Badge variant="outline" className="text-xs rounded-full border-[var(--primary)]/30 text-[var(--primary)]">{event.category}</Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {event.attendees} attending
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-[var(--primary)]">R{event.price.toLocaleString()}</p>
                <ChevronRight className="w-4 h-4 text-[var(--secondary)] mt-1 ml-auto" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // RENDER: Event Details
  const renderEventDetails = () => (
    <div className="space-y-6 page-enter">
      <Button variant="ghost" className="rounded-xl" onClick={() => setCurrentView("discover")}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Events
      </Button>

      {/* Event Header */}
      <Card className="overflow-hidden card-elevated stagger-1">
        <div className="h-56 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a3e] via-[var(--primary)] to-[var(--accent)]" />
          <img src="/gkls-bg-2.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute top-4 right-4 opacity-30">
            <div className="gkls-dots animated">
              <span /><span /><span />
              <span /><span /><span />
              <span /><span /><span />
            </div>
          </div>
          <div className="gkls-geometric w-24 h-24 top-[-12px] left-[-12px] opacity-15" />
          <div className="gkls-geometric w-16 h-16 bottom-8 right-8 opacity-10 ar-float" />
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <Badge className="bg-[var(--secondary)] text-[var(--secondary-foreground)]">{selectedEvent?.category}</Badge>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="glass-dark rounded-xl text-white hover:bg-white/20">
                <Heart className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="glass-dark rounded-xl text-white hover:bg-white/20">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
        </div>
        <CardContent className="pt-5">
          <h1 className="text-2xl font-bold">{selectedEvent?.name}</h1>
          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5 bg-[var(--primary)]/5 px-2.5 py-1 rounded-full">
              <Calendar className="w-4 h-4 text-[var(--primary)]" />
              {selectedEvent?.date}
            </span>
            <span className="flex items-center gap-1.5 bg-[var(--accent)]/5 px-2.5 py-1 rounded-full">
              <MapPin className="w-4 h-4 text-[var(--accent)]" />
              {selectedEvent?.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              {selectedEvent?.attendees} attending
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-[var(--secondary)] text-[var(--secondary)]" />
              {selectedEvent?.rating}
            </span>
          </div>
          <p className="mt-4 text-muted-foreground leading-relaxed">{selectedEvent?.description}</p>
        </CardContent>
      </Card>

      {/* Speakers Preview */}
      <Card className="card-elevated stagger-2">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <CardTitle>Featured Speakers</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex gap-5 overflow-x-auto pb-2 scrollbar-hide">
            {["Dr. Sarah Chen", "Prof. Michael Kim", "Jane Smith"].map((speaker, i) => (
              <div key={i} className={`flex-shrink-0 text-center stagger-${i + 1}`}>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--primary)]/15 to-[var(--accent)]/15 flex items-center justify-center mx-auto ring-2 ring-[var(--secondary)]/20 ring-offset-2">
                  <User className="w-6 h-6 text-[var(--primary)]" />
                </div>
                <p className="text-sm font-medium mt-2">{speaker}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Agenda Preview */}
      <Card className="card-elevated stagger-3">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="gold-accent-line w-6 rounded-full" />
            <CardTitle>Agenda Highlights</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockSessions.slice(0, 3).map((session, idx) => (
              <div key={session.id} className={`flex items-center gap-3 p-3 border rounded-xl hover:bg-[var(--primary)]/5 transition-colors stagger-${idx + 1}`}>
                <div className="text-center bg-gradient-to-b from-[var(--primary)]/10 to-[var(--accent)]/10 rounded-lg p-2 min-w-[60px]">
                  <p className="font-mono font-bold text-[var(--primary)]">{session.time.split(" - ")[0]}</p>
                  <p className="text-xs text-muted-foreground">{session.date}</p>
                </div>
                <div className="flex-1">
                  <p className="font-medium">{session.title}</p>
                  <p className="text-sm text-muted-foreground">{session.speaker}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[var(--secondary)]" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Register Button */}
      <Card className="sticky bottom-4 glass border-[var(--secondary)]/30 shadow-lg stagger-4">
        <CardContent className="pt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Starting from</p>
              <p className="text-2xl font-bold gradient-text">R{selectedEvent?.price.toLocaleString()}</p>
            </div>
            <Button size="lg" className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl shadow-lg" onClick={handleStartRegistration}>
              Register Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  // RENDER: Registration Form
  const renderRegistration = () => (
    <div className="space-y-6 page-enter">
      <Button variant="ghost" className="rounded-xl" onClick={() => setCurrentView("event-details")}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Event
      </Button>

      {/* Progress */}
      <div className="flex items-center gap-2 stagger-1">
        <div className="flex-1 h-2 rounded-full overflow-hidden bg-muted">
          <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] transition-all duration-500" style={{width: '33%'}} />
        </div>
        <span className="text-sm font-medium text-[var(--primary)]">Step 1 of 3</span>
      </div>

      {/* Personal Details */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Details</CardTitle>
          <CardDescription>Tell us about yourself</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={registrationForm.fullName}
                onChange={(e) => setRegistrationForm({...registrationForm, fullName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={registrationForm.email}
                onChange={(e) => setRegistrationForm({...registrationForm, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={registrationForm.phone}
                onChange={(e) => setRegistrationForm({...registrationForm, phone: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company/Organization</Label>
              <Input
                id="company"
                value={registrationForm.company}
                onChange={(e) => setRegistrationForm({...registrationForm, company: e.target.value})}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="dietary">Dietary Requirements</Label>
            <select
              id="dietary"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
              value={registrationForm.dietaryRequirements}
              onChange={(e) => setRegistrationForm({...registrationForm, dietaryRequirements: e.target.value})}
            >
              <option value="">None</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="halal">Halal</option>
              <option value="kosher">Kosher</option>
              <option value="other">Other</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Ticket Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Tickets</CardTitle>
          <CardDescription>Choose your ticket type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTicketTypes.map(ticket => (
              <div key={ticket.id} className={`flex items-center justify-between p-4 border rounded-xl ${
                selectedTickets[ticket.id] > 0 ? "border-primary bg-primary/5" : ""
              } ${!ticket.available ? "opacity-50" : ""}`}>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{ticket.name}</p>
                    {!ticket.available && <Badge variant="secondary">Sold Out</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">{ticket.description}</p>
                  <p className="font-bold mt-1">R{ticket.price.toLocaleString()}</p>
                </div>
                {ticket.available && (
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      disabled={!selectedTickets[ticket.id]}
                      onClick={() => setSelectedTickets({
                        ...selectedTickets,
                        [ticket.id]: Math.max(0, (selectedTickets[ticket.id] || 0) - 1)
                      })}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-8 text-center font-bold">{selectedTickets[ticket.id] || 0}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setSelectedTickets({
                        ...selectedTickets,
                        [ticket.id]: (selectedTickets[ticket.id] || 0) + 1
                      })}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Accommodation */}
      <Card>
        <CardHeader>
          <CardTitle>Accommodation (Optional)</CardTitle>
          <CardDescription>Book your stay</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAccommodation.map(room => (
              <div
                key={room.id}
                className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-colors ${
                  selectedAccommodation === room.id ? "border-primary bg-primary/5" : "hover:bg-muted/50"
                } ${!room.available ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => room.available && setSelectedAccommodation(
                  selectedAccommodation === room.id ? null : room.id
                )}
              >
                <div className="flex items-center gap-3">
                  <Bed className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-semibold">{room.name}</p>
                    <p className="text-sm text-muted-foreground">R{room.price.toLocaleString()}/night</p>
                  </div>
                </div>
                {room.available ? (
                  <div className={`w-5 h-5 rounded-full border-2 ${
                    selectedAccommodation === room.id ? "bg-primary border-primary" : "border-muted-foreground"
                  }`}>
                    {selectedAccommodation === room.id && (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    )}
                  </div>
                ) : (
                  <Badge variant="secondary">Unavailable</Badge>
                )}
              </div>
            ))}
          </div>

          {selectedAccommodation && (
            <div className="mt-4 pt-4 border-t">
              <Label>Number of Nights</Label>
              <div className="flex items-center gap-3 mt-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setAccommodationNights(Math.max(1, accommodationNights - 1))}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-8 text-center font-bold">{accommodationNights}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setAccommodationNights(accommodationNights + 1)}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Continue Button */}
      <Card className="sticky bottom-4 bg-card/95 backdrop-blur-md">
        <CardContent className="pt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-2xl font-bold">R{calculateTotal().toLocaleString()}</p>
            </div>
            <Button
              size="lg"
              disabled={Object.values(selectedTickets).reduce((a, b) => a + b, 0) === 0}
              onClick={handleProceedToCheckout}
            >
              Continue to Payment
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  // RENDER: Checkout
  const renderCheckout = () => (
    <div className="space-y-6 page-enter">
      <Button variant="ghost" className="rounded-xl" onClick={() => setCurrentView("register")}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      {/* Progress */}
      <div className="flex items-center gap-2 stagger-1">
        <div className="flex-1 h-2 rounded-full overflow-hidden bg-muted">
          <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] transition-all duration-500" style={{width: '66%'}} />
        </div>
        <span className="text-sm font-medium text-[var(--accent)]">Step 2 of 3</span>
      </div>

      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Object.entries(selectedTickets).filter(([_, qty]) => qty > 0).map(([ticketId, qty]) => {
              const ticket = mockTicketTypes.find(t => t.id === ticketId)
              return ticket ? (
                <div key={ticketId} className="flex justify-between">
                  <span>{ticket.name} x {qty}</span>
                  <span className="font-medium">R{(ticket.price * qty).toLocaleString()}</span>
                </div>
              ) : null
            })}
            {selectedAccommodation && (
              <div className="flex justify-between">
                <span>
                  {mockAccommodation.find(a => a.id === selectedAccommodation)?.name} x {accommodationNights} nights
                </span>
                <span className="font-medium">
                  R{((mockAccommodation.find(a => a.id === selectedAccommodation)?.price || 0) * accommodationNights).toLocaleString()}
                </span>
              </div>
            )}
            <div className="pt-3 border-t flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>R{calculateTotal().toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>Choose how you'd like to pay</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {["Credit/Debit Card", "PayFast", "EFT Bank Transfer"].map((method, i) => (
              <div key={i} className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer ${
                i === 0 ? "border-primary bg-primary/5" : "hover:bg-muted/50"
              }`}>
                <CreditCard className="w-5 h-5 text-primary" />
                <span className="font-medium">{method}</span>
                <div className={`ml-auto w-5 h-5 rounded-full border-2 ${
                  i === 0 ? "bg-primary border-primary" : "border-muted-foreground"
                }`} />
              </div>
            ))}
          </div>

          {/* Card Form (Simulated) */}
          <div className="mt-6 pt-6 border-t space-y-4">
            <div className="space-y-2">
              <Label>Card Number</Label>
              <Input placeholder="1234 5678 9012 3456" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Expiry Date</Label>
                <Input placeholder="MM/YY" />
              </div>
              <div className="space-y-2">
                <Label>CVV</Label>
                <Input placeholder="123" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pay Button */}
      <Button size="lg" className="w-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl h-14 text-base font-semibold shadow-lg" onClick={handleCompletePayment}>
        <CreditCard className="w-5 h-5 mr-2" />
        Pay R{calculateTotal().toLocaleString()}
      </Button>
    </div>
  )

  // RENDER: Confirmation
  const renderConfirmation = () => (
    <div className="space-y-6 text-center page-enter">
      {/* Progress */}
      <div className="flex items-center gap-2 stagger-1">
        <div className="flex-1">
          <div className="h-2 rounded-full overflow-hidden bg-muted">
            <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] w-full" style={{animation: 'gkls-gradient-shift 3s ease-in-out infinite', backgroundSize: '200% 100%'}} />
          </div>
        </div>
        <span className="text-sm font-semibold text-[var(--success)]">Complete!</span>
      </div>

      {/* Success Message */}
      <Card className="pt-8 card-elevated overflow-hidden relative stagger-2">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)]" />
        <CardContent>
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--success)]/20 to-[var(--success)]/5 flex items-center justify-center mx-auto mb-4 success-celebration ring-4 ring-[var(--success)]/10">
            <CheckCircle2 className="w-10 h-10 text-[var(--success)]" />
          </div>
          <h1 className="text-2xl font-bold">Registration Successful!</h1>
          <p className="text-muted-foreground mt-2">
            Thank you for registering for {selectedEvent?.name}
          </p>

          {/* QR Code Ticket */}
          <div className="mt-6 p-6 bg-gradient-to-br from-[var(--primary)]/5 via-[var(--accent)]/5 to-[var(--secondary)]/5 rounded-2xl relative overflow-hidden">
            <div className="absolute top-2 right-2 opacity-20">
              <div className="gkls-dots">
                <span /><span /><span />
                <span /><span /><span />
                <span /><span /><span />
              </div>
            </div>
            <div className="w-48 h-48 bg-white mx-auto rounded-2xl p-4 flex items-center justify-center shadow-lg ring-1 ring-[var(--border)]">
              <div className="text-center">
                <QrCode className="w-32 h-32 mx-auto" />
                <p className="text-xs font-mono mt-2 text-[var(--primary)]">{ticketQR}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Show this QR code at check-in
            </p>
          </div>

          {/* Order Details */}
          <div className="mt-6 text-left">
            <div className="flex items-center gap-2 mb-3">
              <div className="gold-accent-line w-6 rounded-full" />
              <h3 className="font-semibold">Order Summary</h3>
            </div>
            <div className="space-y-2 text-sm bg-[var(--background-secondary)] rounded-xl p-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order Number</span>
                <span className="font-mono text-[var(--primary)]">#{ticketQR.slice(-8)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Event</span>
                <span>{selectedEvent?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date</span>
                <span>{selectedEvent?.date}</span>
              </div>
              <div className="flex justify-between font-bold pt-3 border-t border-[var(--border)]">
                <span>Total Paid</span>
                <span className="gradient-text">R{calculateTotal().toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Email Confirmation */}
          <div className="mt-6 p-4 bg-gradient-to-r from-[var(--primary)]/5 to-[var(--accent)]/5 rounded-xl flex items-center gap-3 border border-[var(--primary)]/10">
            <div className="p-2 rounded-lg bg-[var(--primary)]/10">
              <Mail className="w-5 h-5 text-[var(--primary)]" />
            </div>
            <div className="text-left text-sm">
              <p className="font-medium">Confirmation email sent</p>
              <p className="text-muted-foreground">{registrationForm.email || user?.email}</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-3">
          <Button className="w-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl h-12 shadow-lg" onClick={handleGoToMyEvent}>
            Go to My Event
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button variant="outline" className="w-full rounded-xl h-12">
            <Share2 className="w-4 h-4 mr-2" />
            Share with Friends
          </Button>
        </CardFooter>
      </Card>
    </div>
  )

  // RENDER: My Event (During Event Experience)
  const renderMyEvent = () => (
    <div className="space-y-6 page-enter">
      {/* Notifications */}
      {mockNotifications.length > 0 && (
        <Card className="bg-gradient-to-r from-[var(--primary)]/5 to-[var(--accent)]/5 border-[var(--primary)]/20 card-elevated stagger-1">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[var(--primary)]/10">
                  <Bell className="w-4 h-4 text-[var(--primary)]" />
                </div>
                <span className="font-medium">Notifications</span>
              </div>
              <Badge className="bg-[var(--secondary)] text-[var(--secondary-foreground)]">{mockNotifications.length}</Badge>
            </div>
            {mockNotifications.slice(0, 2).map(notif => (
              <div key={notif.id} className="flex items-start gap-3 py-2.5 border-t border-[var(--border)]/50 first:border-0">
                <div className={`p-1.5 rounded-lg ${
                  notif.type === "reminder" ? "bg-[var(--primary)]/10" :
                  notif.type === "change" ? "bg-[var(--secondary)]/10" : "bg-[var(--success)]/10"
                }`}>
                  <Bell className={`w-3 h-3 ${
                    notif.type === "reminder" ? "text-[var(--primary)]" :
                    notif.type === "change" ? "text-[var(--secondary)]" : "text-[var(--success)]"
                  }`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm">{notif.message}</p>
                  <p className="text-xs text-muted-foreground">{notif.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* My Ticket */}
      <Card className="overflow-hidden card-elevated stagger-2">
        <div className="h-2 bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)]" />
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="gold-accent-line w-6 rounded-full" />
              <CardTitle className="text-base">My Ticket</CardTitle>
            </div>
            <Badge className="bg-[var(--success)]">Checked In</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 bg-white rounded-xl p-2 border border-[var(--border)] shadow-md relative">
              <QrCode className="w-full h-full" />
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--success)] rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-white" />
              </div>
            </div>
            <div>
              <p className="font-bold text-lg">{selectedEvent?.name || "GKLS 2025"}</p>
              <p className="text-sm text-muted-foreground">{registrationForm.fullName || user?.name}</p>
              <Badge variant="outline" className="mt-2 rounded-full border-[var(--primary)]/30 text-[var(--primary)]">Standard Ticket</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide stagger-3">
        {[
          { id: "agenda", label: "Agenda", icon: Calendar },
          { id: "my-schedule", label: "My Schedule", icon: Clock },
          { id: "polls", label: "Live Polls", icon: Vote },
          { id: "qa", label: "Q&A", icon: MessageSquare },
          { id: "map", label: "Venue Map", icon: Map },
        ].map(tab => (
          <Button
            key={tab.id}
            variant={activeSessionTab === tab.id ? "default" : "outline"}
            size="sm"
            className={`flex-shrink-0 rounded-full transition-all ${
              activeSessionTab === tab.id
                ? "bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] border-0 shadow-md"
                : "hover:border-[var(--primary)]/50"
            }`}
            onClick={() => setActiveSessionTab(tab.id)}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Agenda */}
      {activeSessionTab === "agenda" && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Full Agenda</CardTitle>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockSessions.map(session => (
                <div key={session.id} className={`p-4 border rounded-xl ${
                  mySchedule.includes(session.id) ? "border-primary bg-primary/5" : ""
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {session.isLive && (
                          <Badge className="bg-red-500">
                            <span className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse" />
                            LIVE
                          </Badge>
                        )}
                        <Badge variant="outline">{session.track}</Badge>
                      </div>
                      <h3 className="font-semibold">{session.title}</h3>
                      <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {session.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {session.room}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {session.attendees}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant={mySchedule.includes(session.id) ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleSessionInSchedule(session.id)}
                    >
                      {mySchedule.includes(session.id) ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* My Schedule */}
      {activeSessionTab === "my-schedule" && (
        <Card>
          <CardHeader>
            <CardTitle>My Schedule</CardTitle>
            <CardDescription>Sessions you're planning to attend</CardDescription>
          </CardHeader>
          <CardContent>
            {mySchedule.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No sessions added yet</p>
                <Button variant="outline" className="mt-4" onClick={() => setActiveSessionTab("agenda")}>
                  Browse Agenda
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {mockSessions.filter(s => mySchedule.includes(s.id)).map(session => (
                  <div key={session.id} className="flex items-center justify-between p-4 border rounded-xl">
                    <div>
                      <p className="font-semibold">{session.title}</p>
                      <p className="text-sm text-muted-foreground">{session.time} • {session.room}</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => toggleSessionInSchedule(session.id)}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Live Polls */}
      {activeSessionTab === "polls" && (
        <Card>
          <CardHeader>
            <CardTitle>Live Polls</CardTitle>
            <CardDescription>Participate in session polls</CardDescription>
          </CardHeader>
          <CardContent>
            {mockPolls.filter(p => p.active).map(poll => (
              <div key={poll.id} className="space-y-4">
                <p className="font-medium">{poll.question}</p>
                <div className="space-y-2">
                  {poll.options.map(option => {
                    const percentage = Math.round((option.votes / poll.totalVotes) * 100)
                    return (
                      <div key={option.id} className="relative">
                        <div
                          className="absolute inset-0 bg-primary/10 rounded-lg"
                          style={{ width: `${percentage}%` }}
                        />
                        <div className="relative flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:border-primary">
                          <span>{option.text}</span>
                          <span className="font-medium">{percentage}%</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  {poll.totalVotes} votes
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Q&A */}
      {activeSessionTab === "qa" && (
        <Card>
          <CardHeader>
            <CardTitle>Q&A</CardTitle>
            <CardDescription>Ask questions and upvote others</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-4">
              <Input placeholder="Type your question..." className="flex-1" />
              <Button>
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {mockQuestions.map(q => (
                <div key={q.id} className="flex items-start gap-3 p-3 border rounded-lg">
                  <Button variant="ghost" size="sm" className="flex-col h-auto py-1">
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-xs">{q.upvotes}</span>
                  </Button>
                  <div className="flex-1">
                    <p className="text-sm">{q.question}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{q.user}</span>
                      {q.answered && <Badge variant="outline" className="text-xs">Answered</Badge>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Venue Map */}
      {activeSessionTab === "map" && (
        <Card>
          <CardHeader>
            <CardTitle>Venue Map</CardTitle>
            <CardDescription>Find your way around</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-xl flex items-center justify-center mb-4">
              <div className="text-center">
                <Map className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
                <p className="text-muted-foreground">Interactive venue map</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["Main Hall A", "Hall B", "Room 101", "Foyer"].map((room, i) => (
                <Button key={i} variant="outline" className="justify-start">
                  <Navigation className="w-4 h-4 mr-2" />
                  {room}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )

  // Main render
  return (
    <div className="space-y-6">
      {currentView === "discover" && renderDiscovery()}
      {currentView === "event-details" && renderEventDetails()}
      {currentView === "register" && renderRegistration()}
      {currentView === "checkout" && renderCheckout()}
      {currentView === "confirmation" && renderConfirmation()}
      {currentView === "my-event" && renderMyEvent()}
    </div>
  )
}

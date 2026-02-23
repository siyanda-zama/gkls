"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  BarChart3, TrendingUp, DollarSign, Users, Download, Send,
  FileText, Star, MessageSquare, PieChart, Calendar, Filter,
  CheckCircle2, Mail, Tag, UserPlus, ChevronRight, Plus,
  Trash2, GripVertical, Eye, Copy, ArrowUp, ArrowDown
} from "lucide-react"

interface PostEventAnalyticsProps {
  user: any
}

// Mock revenue data
const mockRevenueData = {
  totalRevenue: 485000,
  revenueGoal: 500000,
  ticketRevenue: 425000,
  accommodationRevenue: 60000,
  byTicketType: [
    { type: "VIP", revenue: 187500, count: 25 },
    { type: "Standard", revenue: 175000, count: 50 },
    { type: "Early Bird", revenue: 62500, count: 25 },
    { type: "Student", revenue: 0, count: 0 },
  ],
  byPaymentMethod: [
    { method: "Credit Card", amount: 350000, percentage: 72 },
    { method: "PayFast", amount: 95000, percentage: 20 },
    { method: "EFT", amount: 40000, percentage: 8 },
  ],
  timeline: [
    { month: "Jun", amount: 45000 },
    { month: "Jul", amount: 85000 },
    { month: "Aug", amount: 145000 },
    { month: "Sep", amount: 210000 },
  ],
  expenses: 180000,
  profit: 305000,
  profitMargin: 63,
}

// Mock survey data
const mockSurveyData = {
  sent: 287,
  completed: 198,
  responseRate: 69,
  averageRating: 4.6,
  npsScore: 72,
  responses: [
    { question: "Overall event satisfaction", type: "rating", average: 4.6, responses: 198 },
    { question: "Quality of speakers", type: "rating", average: 4.8, responses: 195 },
    { question: "Venue facilities", type: "rating", average: 4.3, responses: 192 },
    { question: "Networking opportunities", type: "rating", average: 4.5, responses: 189 },
    { question: "Value for money", type: "rating", average: 4.2, responses: 190 },
  ],
  topFeedback: [
    { text: "Excellent keynote speakers!", count: 45, sentiment: "positive" },
    { text: "Great networking opportunities", count: 38, sentiment: "positive" },
    { text: "Would love more workshop sessions", count: 28, sentiment: "neutral" },
    { text: "Venue was a bit crowded", count: 15, sentiment: "negative" },
  ],
}

// Mock attendee data for export
const mockAttendeeData = {
  total: 287,
  attended: 245,
  noShow: 42,
  fields: [
    { name: "Full Name", selected: true },
    { name: "Email", selected: true },
    { name: "Company", selected: true },
    { name: "Phone", selected: false },
    { name: "Ticket Type", selected: true },
    { name: "Check-in Time", selected: false },
    { name: "Sessions Attended", selected: true },
    { name: "Survey Response", selected: false },
  ],
}

// Mock segments
const mockSegments = [
  { id: "1", name: "VIP Attendees", count: 50, criteria: "Ticket type = VIP" },
  { id: "2", name: "Repeat Attendees", count: 89, criteria: "Previous events > 0" },
  { id: "3", name: "High Engagement", count: 156, criteria: "App sessions > 5" },
  { id: "4", name: "Survey Respondents", count: 198, criteria: "Survey completed = Yes" },
]

// Mock survey questions for builder
const mockSurveyQuestions = [
  { id: "1", type: "rating", question: "How would you rate your overall experience?", required: true },
  { id: "2", type: "rating", question: "How would you rate the quality of speakers?", required: true },
  { id: "3", type: "multiple", question: "Which sessions did you find most valuable?", required: false },
  { id: "4", type: "text", question: "What could we improve for next time?", required: false },
]

export function PostEventAnalytics({ user }: PostEventAnalyticsProps) {
  const [activeSection, setActiveSection] = useState("overview")
  const [selectedFields, setSelectedFields] = useState(mockAttendeeData.fields)
  const [exportFilter, setExportFilter] = useState("all")

  const toggleField = (index: number) => {
    const newFields = [...selectedFields]
    newFields[index].selected = !newFields[index].selected
    setSelectedFields(newFields)
  }

  const handleExport = (format: string) => {
    alert(`Exporting data as ${format.toUpperCase()}...`)
  }

  const renderOverview = () => (
    <div className="space-y-6 page-enter">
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
        <div className="relative z-10">
          <h2 className="text-xl font-bold">Post-Event Analytics</h2>
          <p className="text-white/70 text-sm mt-1">Comprehensive event performance overview</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/50 to-transparent" />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="card-elevated overflow-hidden stagger-2">
          <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--secondary)]/50" />
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--secondary)]/15 to-[var(--secondary)]/5">
                <DollarSign className="w-5 h-5 text-[var(--secondary)]" />
              </div>
              <div>
                <p className="text-2xl font-bold">R{(mockRevenueData.totalRevenue / 1000).toFixed(0)}k</p>
                <p className="text-xs text-muted-foreground">Total Revenue</p>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs text-[var(--success)]">
              <ArrowUp className="w-3 h-3" />
              {Math.round((mockRevenueData.totalRevenue / mockRevenueData.revenueGoal) * 100)}% of goal
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated overflow-hidden stagger-3">
          <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--primary)]/50" />
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--primary)]/15 to-[var(--primary)]/5">
                <Users className="w-5 h-5 text-[var(--primary)]" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockAttendeeData.attended}</p>
                <p className="text-xs text-muted-foreground">Attended</p>
              </div>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              {mockAttendeeData.noShow} no-shows
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated overflow-hidden stagger-4">
          <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--accent)]/50" />
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--secondary)]/15 to-[var(--secondary)]/5">
                <Star className="w-5 h-5 text-[var(--secondary)]" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockSurveyData.averageRating}</p>
                <p className="text-xs text-muted-foreground">Avg Rating</p>
              </div>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              {mockSurveyData.responseRate}% response rate
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated overflow-hidden stagger-5">
          <div className="h-1 bg-gradient-to-r from-[var(--accent)] to-[var(--primary)]/50" />
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--accent)]/15 to-[var(--accent)]/5">
                <TrendingUp className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <div>
                <p className="text-2xl font-bold">+{mockSurveyData.npsScore}</p>
                <p className="text-xs text-muted-foreground">NPS Score</p>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs text-[var(--success)]">
              Excellent
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue vs Goal */}
      <Card className="card-elevated overflow-hidden stagger-6">
        <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Revenue Progress</CardTitle>
              <CardDescription>Compared to goal</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">R{mockRevenueData.totalRevenue.toLocaleString()}</span>
            <span className="text-muted-foreground">Goal: R{mockRevenueData.revenueGoal.toLocaleString()}</span>
          </div>
          <div className="h-4 rounded-full overflow-hidden bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)]"
              style={{ width: `${(mockRevenueData.totalRevenue / mockRevenueData.revenueGoal) * 100}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-lg font-bold text-[var(--success)]">R{mockRevenueData.profit.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Net Profit</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold">{mockRevenueData.profitMargin}%</p>
              <p className="text-xs text-muted-foreground">Profit Margin</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-red-500">R{mockRevenueData.expenses.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Expenses</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: BarChart3, label: "Revenue Details", section: "revenue", delay: "stagger-7" },
          { icon: MessageSquare, label: "Survey Results", section: "surveys", delay: "stagger-8" },
          { icon: Download, label: "Export Data", section: "export", delay: "stagger-9" },
          { icon: Mail, label: "Marketing", section: "marketing", delay: "stagger-10" },
        ].map((action) => (
          <div
            key={action.section}
            className={`rounded-2xl card-elevated interactive-scale cursor-pointer p-4 flex flex-col items-center text-center ${action.delay}`}
            onClick={() => setActiveSection(action.section)}
          >
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mb-2">
              <action.icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium">{action.label}</span>
          </div>
        ))}
      </div>
    </div>
  )

  const renderRevenue = () => (
    <div className="space-y-6 page-enter">
      {/* Revenue Breakdown */}
      <Card className="card-elevated overflow-hidden stagger-1">
        <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Revenue by Ticket Type</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRevenueData.byTicketType.map((ticket, i) => (
              <div key={ticket.type} className={`flex items-center gap-4 stagger-${i + 2}`}>
                <div className="w-24">
                  <p className="font-medium">{ticket.type}</p>
                  <p className="text-xs text-muted-foreground">{ticket.count} sold</p>
                </div>
                <div className="flex-1">
                  <div className="h-6 rounded-full overflow-hidden bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)]"
                      style={{ width: `${mockRevenueData.ticketRevenue > 0 ? (ticket.revenue / mockRevenueData.ticketRevenue) * 100 : 0}%` }}
                    />
                  </div>
                </div>
                <div className="w-24 text-right">
                  <p className="font-bold">R{ticket.revenue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card className="card-elevated overflow-hidden stagger-3">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Revenue by Payment Method</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {mockRevenueData.byPaymentMethod.map((method, i) => (
              <div key={method.method} className={`text-center p-4 rounded-xl hover:bg-[var(--primary)]/5 transition-colors stagger-${i + 4}`}>
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/10 flex items-center justify-center">
                  <span className="text-xl font-bold text-[var(--primary)]">{method.percentage}%</span>
                </div>
                <p className="font-medium">{method.method}</p>
                <p className="text-sm text-muted-foreground">R{method.amount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Revenue Timeline */}
      <Card className="card-elevated overflow-hidden stagger-5">
        <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Revenue Timeline</CardTitle>
              <CardDescription>Cumulative revenue over time</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-48 flex items-end gap-4">
            {mockRevenueData.timeline.map((point, i) => {
              const height = (point.amount / mockRevenueData.totalRevenue) * 100
              return (
                <div key={i} className={`flex-1 flex flex-col items-center stagger-${i + 6}`}>
                  <div
                    className="w-full rounded-t transition-all hover:opacity-80 bg-gradient-to-t from-[var(--primary)] to-[var(--accent)]"
                    style={{ height: `${height}%` }}
                  />
                  <p className="text-xs text-muted-foreground mt-2">{point.month}</p>
                  <p className="text-xs font-medium">R{(point.amount / 1000).toFixed(0)}k</p>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Profit Calculation */}
      <Card className="card-elevated overflow-hidden stagger-7">
        <div className="h-1 bg-gradient-to-r from-[var(--success)] to-[var(--success)]/50" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Profit Summary</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Total Revenue</span>
              <span className="font-bold">R{mockRevenueData.totalRevenue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-red-500">
              <span>Total Expenses</span>
              <span className="font-bold">-R{mockRevenueData.expenses.toLocaleString()}</span>
            </div>
            <div className="pt-3 border-t flex justify-between text-lg">
              <span className="font-bold">Net Profit</span>
              <span className="font-bold text-[var(--success)]">R{mockRevenueData.profit.toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderSurveys = () => (
    <div className="space-y-6 page-enter">
      {/* Survey Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="card-elevated overflow-hidden stagger-1">
          <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--primary)]/50" />
          <CardContent className="pt-4 text-center">
            <p className="text-3xl font-bold">{mockSurveyData.completed}</p>
            <p className="text-sm text-muted-foreground">Responses</p>
            <p className="text-xs text-[var(--success)] mt-1">{mockSurveyData.responseRate}% rate</p>
          </CardContent>
        </Card>
        <Card className="card-elevated overflow-hidden stagger-2">
          <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--secondary)]/50" />
          <CardContent className="pt-4 text-center">
            <p className="text-3xl font-bold">{mockSurveyData.averageRating}</p>
            <p className="text-sm text-muted-foreground">Avg Rating</p>
            <div className="flex justify-center gap-1 mt-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className={`w-3 h-3 ${i <= Math.round(mockSurveyData.averageRating) ? "fill-[var(--secondary)] text-[var(--secondary)]" : "text-muted"}`} />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="card-elevated overflow-hidden stagger-3">
          <div className="h-1 bg-gradient-to-r from-[var(--accent)] to-[var(--accent)]/50" />
          <CardContent className="pt-4 text-center">
            <p className="text-3xl font-bold text-[var(--success)]">+{mockSurveyData.npsScore}</p>
            <p className="text-sm text-muted-foreground">NPS Score</p>
            <p className="text-xs text-[var(--success)] mt-1">Excellent</p>
          </CardContent>
        </Card>
      </div>

      {/* Rating Breakdown */}
      <Card className="card-elevated overflow-hidden stagger-4">
        <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Rating Breakdown</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockSurveyData.responses.map((item, i) => (
              <div key={i} className={`flex items-center gap-4 stagger-${i + 5}`}>
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.question}</p>
                  <p className="text-xs text-muted-foreground">{item.responses} responses</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2.5 rounded-full overflow-hidden bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)]"
                      style={{ width: `${(item.average / 5) * 100}%` }}
                    />
                  </div>
                  <span className="font-bold w-8">{item.average}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Feedback */}
      <Card className="card-elevated overflow-hidden stagger-6">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Top Feedback</CardTitle>
              <CardDescription>Most common responses</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockSurveyData.topFeedback.map((feedback, i) => (
              <div key={i} className={`flex items-center justify-between p-3 border rounded-xl hover:bg-[var(--primary)]/5 transition-colors stagger-${i + 7}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    feedback.sentiment === "positive" ? "bg-[var(--success)]" :
                    feedback.sentiment === "negative" ? "bg-red-500" : "bg-[var(--secondary)]"
                  }`} />
                  <span>{feedback.text}</span>
                </div>
                <Badge variant="outline">{feedback.count} mentions</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Survey Builder */}
      <Card className="card-elevated overflow-hidden stagger-8">
        <div className="h-1 bg-gradient-to-r from-[var(--accent)] to-[var(--secondary)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Survey Builder</CardTitle>
                  <CardDescription>Create or edit post-event survey</CardDescription>
                </div>
                <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl border-0">
                  <Send className="w-4 h-4 mr-2" />
                  Send Survey
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockSurveyQuestions.map((q, i) => (
              <div key={q.id} className={`flex items-center gap-3 p-3 border rounded-xl group hover:bg-[var(--primary)]/5 transition-colors stagger-${i + 9}`}>
                <GripVertical className="w-4 h-4 text-muted-foreground cursor-move" />
                <Badge variant="outline">{q.type}</Badge>
                <span className="flex-1">{q.question}</span>
                {q.required && <Badge className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] border-0 text-white">Required</Badge>}
                <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button variant="outline" className="w-full rounded-xl bg-gradient-to-r from-[var(--primary)]/5 to-[var(--accent)]/5 hover:from-[var(--primary)]/10 hover:to-[var(--accent)]/10 border-dashed border-[var(--primary)]/30">
              <Plus className="w-4 h-4 mr-2" />
              Add Question
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderExport = () => (
    <div className="space-y-6 page-enter">
      {/* Export Options */}
      <Card className="card-elevated overflow-hidden stagger-1">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Export Attendee Data</CardTitle>
              <CardDescription>Download attendee information</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filter */}
          <div className="space-y-2">
            <Label>Filter Attendees</Label>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Registrations", count: mockAttendeeData.total },
                { id: "attended", label: "Attended", count: mockAttendeeData.attended },
                { id: "noshow", label: "No-Shows", count: mockAttendeeData.noShow },
              ].map(filter => (
                <Button
                  key={filter.id}
                  variant={exportFilter === filter.id ? "default" : "outline"}
                  size="sm"
                  className={`rounded-xl transition-all ${
                    exportFilter === filter.id
                      ? "bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] border-0 shadow-md"
                      : "hover:border-[var(--primary)]/50"
                  }`}
                  onClick={() => setExportFilter(filter.id)}
                >
                  {filter.label} ({filter.count})
                </Button>
              ))}
            </div>
          </div>

          {/* Field Selection */}
          <div className="space-y-2">
            <Label>Select Fields to Export</Label>
            <div className="grid grid-cols-2 gap-2">
              {selectedFields.map((field, i) => (
                <div
                  key={field.name}
                  className={`flex items-center gap-2 p-3 border rounded-xl cursor-pointer transition-colors ${
                    field.selected ? "border-[var(--primary)] bg-[var(--primary)]/5" : "hover:bg-muted/50"
                  }`}
                  onClick={() => toggleField(i)}
                >
                  <div className={`w-4 h-4 rounded border ${
                    field.selected ? "bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] border-[var(--primary)]" : "border-muted-foreground"
                  } flex items-center justify-center`}>
                    {field.selected && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <span>{field.name}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button className="flex-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl border-0" onClick={() => handleExport("csv")}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" className="flex-1 rounded-xl hover:border-[var(--primary)]/50" onClick={() => handleExport("excel")}>
            <Download className="w-4 h-4 mr-2" />
            Export Excel
          </Button>
        </CardFooter>
      </Card>

      {/* Quick Export */}
      <Card className="card-elevated overflow-hidden stagger-2">
        <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Quick Export</CardTitle>
              <CardDescription>Common export templates</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Mail, label: "Email List", desc: "Names & Emails only", delay: "stagger-3" },
              { icon: FileText, label: "Full Report", desc: "All fields included", delay: "stagger-4" },
              { icon: BarChart3, label: "Analytics Report", desc: "Engagement data", delay: "stagger-5" },
              { icon: MessageSquare, label: "Survey Results", desc: "All responses", delay: "stagger-6" },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl card-elevated interactive-scale cursor-pointer p-4 flex flex-col items-center text-center ${item.delay}`}
              >
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mb-2">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-xs text-muted-foreground">{item.desc}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderMarketing = () => (
    <div className="space-y-6 page-enter">
      {/* Segments */}
      <Card className="card-elevated overflow-hidden stagger-1">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Audience Segments</CardTitle>
                  <CardDescription>Create targeted marketing lists</CardDescription>
                </div>
                <Button className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:opacity-90 rounded-xl border-0">
                  <Plus className="w-4 h-4 mr-2" />
                  New Segment
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockSegments.map((segment, i) => (
              <div key={segment.id} className={`flex items-center justify-between p-4 border rounded-xl hover:bg-[var(--primary)]/5 transition-colors stagger-${i + 2}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-[var(--primary)]/15 to-[var(--accent)]/10">
                    <Tag className="w-4 h-4 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="font-semibold">{segment.name}</p>
                    <p className="text-sm text-muted-foreground">{segment.criteria}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="outline">{segment.count} contacts</Badge>
                  <Button variant="ghost" size="sm" className="rounded-xl hover:bg-[var(--primary)]/10">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tagging */}
      <Card className="card-elevated overflow-hidden stagger-3">
        <div className="h-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Attendee Tags</CardTitle>
              <CardDescription>Tag attendees for follow-up campaigns</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge className="bg-[var(--success)] hover:bg-[var(--success)]/80 text-white">Interested in future events</Badge>
            <Badge className="bg-gradient-to-r from-[var(--primary)] to-[var(--primary)]/80 text-white">Potential sponsor</Badge>
            <Badge className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent)]/80 text-white">Speaker candidate</Badge>
            <Badge variant="outline" className="cursor-pointer hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/5">
              <Plus className="w-3 h-3 mr-1" />
              Add Tag
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Select attendees in the export section to apply tags
          </p>
        </CardContent>
      </Card>

      {/* Email Export */}
      <Card className="card-elevated overflow-hidden stagger-4">
        <div className="h-1 bg-gradient-to-r from-[var(--accent)] to-[var(--secondary)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Email List Export</CardTitle>
              <CardDescription>Export for marketing tools</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Mail, label: "Mailchimp", delay: "stagger-5" },
              { icon: Mail, label: "SendGrid", delay: "stagger-6" },
              { icon: Mail, label: "HubSpot", delay: "stagger-7" },
              { icon: Download, label: "CSV", delay: "stagger-8" },
            ].map((tool) => (
              <div
                key={tool.label}
                className={`rounded-2xl card-elevated interactive-scale cursor-pointer p-4 flex flex-col items-center text-center ${tool.delay}`}
              >
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mb-2">
                  <tool.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium">{tool.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Follow-up Campaign */}
      <Card className="card-elevated overflow-hidden stagger-5">
        <div className="h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]" />
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="gold-accent-line w-6 rounded-full" />
            <div>
              <CardTitle>Quick Follow-up</CardTitle>
              <CardDescription>Send post-event communications</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: CheckCircle2, label: "Thank You Email", desc: "To all attendees", color: "var(--success)", delay: "stagger-6" },
              { icon: MessageSquare, label: "Survey Reminder", desc: "Non-respondents", color: "var(--primary)", delay: "stagger-7" },
              { icon: FileText, label: "Resources Email", desc: "Slides & recordings", color: "var(--accent)", delay: "stagger-8" },
              { icon: Calendar, label: "Save the Date", desc: "Next year's event", color: "var(--secondary)", delay: "stagger-9" },
            ].map((action) => (
              <div
                key={action.label}
                className={`rounded-2xl card-elevated interactive-scale cursor-pointer p-4 flex flex-col items-center text-center ${action.delay}`}
              >
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mb-2">
                  <action.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
                <span className="text-xs text-muted-foreground">{action.desc}</span>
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
          { id: "overview", label: "Overview", icon: BarChart3 },
          { id: "revenue", label: "Revenue", icon: DollarSign },
          { id: "surveys", label: "Surveys", icon: MessageSquare },
          { id: "export", label: "Export Data", icon: Download },
          { id: "marketing", label: "Marketing", icon: Mail },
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
      {activeSection === "revenue" && renderRevenue()}
      {activeSection === "surveys" && renderSurveys()}
      {activeSection === "export" && renderExport()}
      {activeSection === "marketing" && renderMarketing()}
    </div>
  )
}

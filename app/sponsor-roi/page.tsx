"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import {
  TrendingUp,
  Users,
  Clock,
  Target,
  Download,
  ArrowLeft,
  DollarSign,
  Eye,
  MousePointerClick,
  Share2,
  Award,
  Zap,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const COLORS = {
  primary: "hsl(220, 70%, 50%)",
  accent: "hsl(24, 90%, 50%)",
  success: "hsl(142, 76%, 36%)",
  warning: "hsl(38, 92%, 50%)",
}

export default function SponsorROIPage() {
  const [selectedSponsor, setSelectedSponsor] = useState("TechCorp 5G")

  // Sponsor data
  const sponsors = [
    {
      name: "TechCorp 5G",
      logo: "/gkls-logo.png",
      booth: "A1",
      totalVisits: 145,
      uniqueVisitors: 132,
      avgDwellTime: 5.2,
      leadsCaptured: 89,
      hotLeads: 38,
      warmLeads: 34,
      coolLeads: 17,
      conversionRate: 61.4,
      costPerLead: 128,
      roiMultiplier: 3.2,
      arEngagementRate: 92,
      shareRate: 28,
    },
    {
      name: "Innovation Labs",
      logo: "/gkls-logo.png",
      booth: "A2",
      totalVisits: 128,
      uniqueVisitors: 115,
      avgDwellTime: 4.8,
      leadsCaptured: 76,
      hotLeads: 28,
      warmLeads: 32,
      coolLeads: 16,
      conversionRate: 59.4,
      costPerLead: 142,
      roiMultiplier: 2.9,
      arEngagementRate: 88,
      shareRate: 24,
    },
    {
      name: "Future Networks",
      logo: "/gkls-logo.png",
      booth: "A3",
      totalVisits: 112,
      uniqueVisitors: 98,
      avgDwellTime: 4.1,
      leadsCaptured: 68,
      hotLeads: 22,
      warmLeads: 28,
      coolLeads: 18,
      conversionRate: 60.7,
      costPerLead: 156,
      roiMultiplier: 2.6,
      arEngagementRate: 85,
      shareRate: 21,
    },
  ]

  const sponsor = sponsors.find((s) => s.name === selectedSponsor) || sponsors[0]

  // Hourly engagement data
  const hourlyData = [
    { time: "08:00", visits: 8, leads: 4, dwellTime: 4.2 },
    { time: "09:00", visits: 22, leads: 14, dwellTime: 5.8 },
    { time: "10:00", visits: 28, leads: 18, dwellTime: 6.1 },
    { time: "11:00", visits: 24, leads: 15, dwellTime: 5.4 },
    { time: "12:00", visits: 14, leads: 8, dwellTime: 4.2 },
    { time: "13:00", visits: 16, leads: 10, dwellTime: 4.6 },
    { time: "14:00", visits: 20, leads: 12, dwellTime: 5.2 },
    { time: "15:00", visits: 18, leads: 11, dwellTime: 4.9 },
  ]

  // Visitor behavior radar
  const behaviorData = [
    { metric: "AR Engagement", value: sponsor.arEngagementRate },
    { metric: "Dwell Time", value: (sponsor.avgDwellTime / 8) * 100 },
    { metric: "Lead Conversion", value: sponsor.conversionRate },
    { metric: "Content Shares", value: sponsor.shareRate * 3 },
    { metric: "Return Visits", value: ((sponsor.totalVisits - sponsor.uniqueVisitors) / sponsor.totalVisits) * 100 },
  ]

  // Lead quality breakdown
  const leadBreakdown = [
    { quality: "Hot Leads", count: sponsor.hotLeads, color: COLORS.success },
    { quality: "Warm Leads", count: sponsor.warmLeads, color: COLORS.warning },
    { quality: "Cool Leads", count: sponsor.coolLeads, color: COLORS.primary },
  ]

  // ROI calculation
  const investmentCost = 15000 // Example: R15,000 booth cost
  const leadValue = 500 // Example: R500 per qualified lead
  const projectedRevenue = sponsor.hotLeads * leadValue * 0.7 + sponsor.warmLeads * leadValue * 0.3
  const actualROI = ((projectedRevenue - investmentCost) / investmentCost * 100).toFixed(1)

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="p-2 rounded-lg bg-primary/20 ar-glow">
              <Image
                src="/gkls-logo.png"
                alt="GKLS 2025 Logo"
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold">Sponsor ROI Portal</h1>
              <p className="text-xs text-muted-foreground">Individual sponsor performance metrics</p>
            </div>
          </div>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          {/* Sponsor Selector */}
          <Card>
            <CardHeader>
              <CardTitle>Select Sponsor</CardTitle>
              <CardDescription>View detailed ROI metrics for individual sponsors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sponsors.map((s) => (
                  <Card
                    key={s.name}
                    className={`cursor-pointer transition-all hover:scale-105 ${
                      selectedSponsor === s.name ? "ring-2 ring-primary bg-primary/5" : ""
                    }`}
                    onClick={() => setSelectedSponsor(s.name)}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Image
                          src={s.logo}
                          alt={s.name}
                          width={40}
                          height={40}
                          className="rounded-lg"
                        />
                        <div>
                          <h3 className="font-semibold">{s.name}</h3>
                          <p className="text-sm text-muted-foreground">Booth {s.booth}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary">{s.roiMultiplier}x ROI</Badge>
                        <Badge variant="outline">{s.leadsCaptured} leads</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Metrics Overview */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-gradient-to-br from-accent/20 to-accent/20 border-accent/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Visits</CardTitle>
                <Users className="h-4 w-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-accent">{sponsor.totalVisits}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {sponsor.uniqueVisitors} unique visitors
                </p>
                <Progress
                  value={(sponsor.uniqueVisitors / sponsor.totalVisits) * 100}
                  className="mt-2 h-2"
                />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-chart-3/20 to-chart-3/20 border-chart-3/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Leads Captured</CardTitle>
                <Target className="h-4 w-4 text-chart-3" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-chart-3">{sponsor.leadsCaptured}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {sponsor.conversionRate.toFixed(1)}% conversion rate
                </p>
                <Progress value={sponsor.conversionRate} className="mt-2 h-2" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/20 to-primary/20 border-primary/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Dwell Time</CardTitle>
                <Clock className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{sponsor.avgDwellTime} min</div>
                <p className="text-xs text-muted-foreground mt-1">
                  73% above industry avg
                </p>
                <Progress value={(sponsor.avgDwellTime / 8) * 100} className="mt-2 h-2" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-orange-500/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">ROI Multiplier</CardTitle>
                <TrendingUp className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-500">{sponsor.roiMultiplier}x</div>
                <p className="text-xs text-muted-foreground mt-1">
                  vs 0.8x traditional booth
                </p>
                <Progress value={(sponsor.roiMultiplier / 5) * 100} className="mt-2 h-2" />
              </CardContent>
            </Card>
          </div>

          {/* ROI Breakdown */}
          <Card className="bg-gradient-to-br from-chart-3/10 to-chart-3/10 border-chart-3/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-chart-3" />
                Financial ROI Projection
              </CardTitle>
              <CardDescription>Based on current engagement metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center p-4 bg-card rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Investment</p>
                  <p className="text-2xl font-bold">R{investmentCost.toLocaleString()}</p>
                </div>
                <div className="text-center p-4 bg-card rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Cost Per Lead</p>
                  <p className="text-2xl font-bold text-primary">R{sponsor.costPerLead}</p>
                </div>
                <div className="text-center p-4 bg-card rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Projected Revenue</p>
                  <p className="text-2xl font-bold text-accent">R{projectedRevenue.toLocaleString()}</p>
                </div>
                <div className="text-center p-4 bg-chart-3/20 rounded-lg border border-chart-3/30">
                  <p className="text-sm text-muted-foreground mb-2">ROI</p>
                  <p className="text-2xl font-bold text-chart-3">+{actualROI}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="engagement" className="space-y-4">
            <TabsList>
              <TabsTrigger value="engagement">Engagement</TabsTrigger>
              <TabsTrigger value="leads">Lead Quality</TabsTrigger>
              <TabsTrigger value="behavior">Visitor Behavior</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
            </TabsList>

            {/* Engagement Tab */}
            <TabsContent value="engagement" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Hourly Engagement Metrics</CardTitle>
                  <CardDescription>Visitor activity throughout the day</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={hourlyData}>
                      <defs>
                        <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.8} />
                          <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={COLORS.success} stopOpacity={0.8} />
                          <stop offset="95%" stopColor={COLORS.success} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="time" stroke="hsl(var(--foreground))" />
                      <YAxis stroke="hsl(var(--foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="visits"
                        stroke={COLORS.primary}
                        fillOpacity={1}
                        fill="url(#colorVisits)"
                        name="Visits"
                      />
                      <Area
                        type="monotone"
                        dataKey="leads"
                        stroke={COLORS.success}
                        fillOpacity={1}
                        fill="url(#colorLeads)"
                        name="Leads"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Dwell Time Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={hourlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="time" stroke="hsl(var(--foreground))" />
                        <YAxis stroke="hsl(var(--foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="dwellTime" fill={COLORS.accent} name="Dwell Time (min)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Engagement Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium flex items-center gap-2">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                          AR Engagement
                        </span>
                        <span className="text-sm font-bold">{sponsor.arEngagementRate}%</span>
                      </div>
                      <Progress value={sponsor.arEngagementRate} className="h-2" />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium flex items-center gap-2">
                          <MousePointerClick className="w-4 h-4 text-muted-foreground" />
                          Lead Conversion
                        </span>
                        <span className="text-sm font-bold">{sponsor.conversionRate.toFixed(1)}%</span>
                      </div>
                      <Progress value={sponsor.conversionRate} className="h-2" />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium flex items-center gap-2">
                          <Share2 className="w-4 h-4 text-muted-foreground" />
                          Social Shares
                        </span>
                        <span className="text-sm font-bold">{sponsor.shareRate}%</span>
                      </div>
                      <Progress value={sponsor.shareRate * 3} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Lead Quality Tab */}
            <TabsContent value="leads" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-500/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-red-500" />
                      Hot Leads
                    </CardTitle>
                    <CardDescription>&gt;5 min engagement</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-red-500">{sponsor.hotLeads}</div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {((sponsor.hotLeads / sponsor.leadsCaptured) * 100).toFixed(1)}% of leads
                    </p>
                    <Badge className="mt-3 bg-red-500">High Priority</Badge>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-yellow-500/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-500" />
                      Warm Leads
                    </CardTitle>
                    <CardDescription>3-5 min engagement</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-yellow-500">{sponsor.warmLeads}</div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {((sponsor.warmLeads / sponsor.leadsCaptured) * 100).toFixed(1)}% of leads
                    </p>
                    <Badge className="mt-3 bg-yellow-500">Nurture</Badge>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-accent/20 to-accent/20 border-accent/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-accent" />
                      Cool Leads
                    </CardTitle>
                    <CardDescription>&lt;3 min engagement</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-accent">{sponsor.coolLeads}</div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {((sponsor.coolLeads / sponsor.leadsCaptured) * 100).toFixed(1)}% of leads
                    </p>
                    <Badge className="mt-3 bg-accent">Follow-up</Badge>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Lead Quality Breakdown</CardTitle>
                  <CardDescription>Detailed analysis of captured leads</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {leadBreakdown.map((item) => (
                      <div key={item.quality}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{item.quality}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold">{item.count}</span>
                            <Badge variant="outline">
                              {((item.count / sponsor.leadsCaptured) * 100).toFixed(1)}%
                            </Badge>
                          </div>
                        </div>
                        <Progress
                          value={(item.count / sponsor.leadsCaptured) * 100}
                          className="h-3"
                          style={{ backgroundColor: `${item.color}20` }}
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Visitor Behavior Tab */}
            <TabsContent value="behavior" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Visitor Behavior Analysis</CardTitle>
                  <CardDescription>Multi-dimensional engagement patterns</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <RadarChart data={behaviorData}>
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis dataKey="metric" stroke="hsl(var(--foreground))" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="hsl(var(--foreground))" />
                      <Radar
                        name={sponsor.name}
                        dataKey="value"
                        stroke={COLORS.primary}
                        fill={COLORS.primary}
                        fillOpacity={0.6}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Timeline Tab */}
            <TabsContent value="timeline" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Engagement Timeline</CardTitle>
                  <CardDescription>Visit and lead progression over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={hourlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="time" stroke="hsl(var(--foreground))" />
                      <YAxis stroke="hsl(var(--foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="visits"
                        stroke={COLORS.primary}
                        strokeWidth={2}
                        name="Visits"
                      />
                      <Line
                        type="monotone"
                        dataKey="leads"
                        stroke={COLORS.success}
                        strokeWidth={2}
                        name="Leads"
                      />
                      <Line
                        type="monotone"
                        dataKey="dwellTime"
                        stroke={COLORS.accent}
                        strokeWidth={2}
                        name="Dwell Time"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

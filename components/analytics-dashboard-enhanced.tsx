"use client"

import { useState, useEffect } from "react"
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
  PieChart,
  Pie,
  AreaChart,
  Area,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Target,
  Award,
  DollarSign,
  Eye,
  MousePointerClick,
  Share2,
  Download,
  Calendar,
  Zap,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
} from "lucide-react"

// Color palette for charts
const COLORS = {
  primary: "hsl(220, 70%, 50%)",
  accent: "hsl(24, 90%, 50%)",
  success: "hsl(142, 76%, 36%)",
  warning: "hsl(38, 92%, 50%)",
  danger: "hsl(0, 84%, 60%)",
  chart1: "hsl(220, 70%, 50%)",
  chart2: "hsl(160, 60%, 45%)",
  chart3: "hsl(30, 80%, 55%)",
  chart4: "hsl(280, 65%, 60%)",
  chart5: "hsl(340, 75%, 55%)",
}

interface AnalyticsData {
  totalVisitors: number
  activeEngagement: number
  avgEngagementTime: number
  sponsorInteractions: number
  leadsCaptured: number
  costPerLead: number
  conversionRate: number
  roiMultiplier: number
  arUsageRate: number
  shareRate: number
  treasureHuntCompletions: number
  networkingConnections: number
}

interface StatCardProps {
  title: string
  value: string | number
  change?: number
  icon: React.ElementType
  target?: number
  current?: number
  prefix?: string
  suffix?: string
}

function StatCard({ title, value, change, icon: Icon, target, current, prefix, suffix }: StatCardProps) {
  const hasTarget = target !== undefined && current !== undefined
  const progress = hasTarget ? (current / target) * 100 : 0
  const isPositive = change !== undefined && change >= 0

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {prefix}
          {value}
          {suffix}
        </div>
        {change !== undefined && (
          <div className="flex items-center text-xs text-muted-foreground mt-1">
            {isPositive ? (
              <TrendingUp className="w-3 h-3 mr-1 text-chart-3" />
            ) : (
              <TrendingDown className="w-3 h-3 mr-1 text-red-500" />
            )}
            <span className={isPositive ? "text-chart-3" : "text-red-500"}>
              {change > 0 ? "+" : ""}
              {change}%
            </span>
            <span className="ml-1">vs last event</span>
          </div>
        )}
        {hasTarget && (
          <div className="mt-3 space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Target: {target}</span>
              <span>{progress.toFixed(0)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function AnalyticsDashboardEnhanced() {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalVisitors: 847,
    activeEngagement: 623,
    avgEngagementTime: 4.2,
    sponsorInteractions: 412,
    leadsCaptured: 286,
    costPerLead: 145,
    conversionRate: 34,
    roiMultiplier: 2.8,
    arUsageRate: 78,
    shareRate: 23,
    treasureHuntCompletions: 156,
    networkingConnections: 389,
  })

  // Simulated hourly engagement data
  const [hourlyData, setHourlyData] = useState([
    { time: "08:00", visitors: 45, engagement: 32, arUsage: 28, sponsors: 15 },
    { time: "09:00", visitors: 128, engagement: 95, arUsage: 89, sponsors: 42 },
    { time: "10:00", visitors: 156, engagement: 124, arUsage: 112, sponsors: 68 },
    { time: "11:00", visitors: 142, engagement: 118, arUsage: 98, sponsors: 54 },
    { time: "12:00", visitors: 89, engagement: 67, arUsage: 52, sponsors: 28 },
    { time: "13:00", visitors: 95, engagement: 74, arUsage: 61, sponsors: 35 },
    { time: "14:00", visitors: 134, engagement: 108, arUsage: 95, sponsors: 62 },
    { time: "15:00", visitors: 118, engagement: 92, arUsage: 78, sponsors: 48 },
  ])

  // Sponsor booth performance data
  const sponsorBoothData = [
    { name: "TechCorp 5G", visits: 145, dwellTime: 5.2, leads: 89, roi: 3.2 },
    { name: "Innovation Labs", visits: 128, dwellTime: 4.8, leads: 76, roi: 2.9 },
    { name: "Future Networks", visits: 112, dwellTime: 4.1, leads: 68, roi: 2.6 },
    { name: "Smart City Solutions", visits: 98, dwellTime: 3.9, leads: 54, roi: 2.3 },
    { name: "Connectivity Plus", visits: 87, dwellTime: 3.6, leads: 48, roi: 2.1 },
    { name: "Digital Transform", visits: 76, dwellTime: 3.2, leads: 42, roi: 1.9 },
  ]

  // AR feature adoption funnel
  const arFunnelData = [
    { stage: "App Opens", value: 847, percentage: 100 },
    { stage: "AR Launched", value: 661, percentage: 78 },
    { stage: "AR Engaged", value: 528, percentage: 62 },
    { stage: "Action Taken", value: 412, percentage: 49 },
    { stage: "Lead Captured", value: 286, percentage: 34 },
  ]

  // Engagement distribution by activity type
  const engagementDistribution = [
    { name: "AR Navigation", value: 32, count: 271 },
    { name: "Sponsor Booths", value: 28, count: 237 },
    { name: "Networking", value: 24, count: 203 },
    { name: "Treasure Hunt", value: 16, count: 136 },
  ]

  // Dwell time by content type
  const dwellTimeData = [
    { content: "5G Demo", avgTime: 5.2, visitors: 145 },
    { content: "VR Showcase", avgTime: 4.8, visitors: 128 },
    { content: "AR Research", avgTime: 4.3, visitors: 156 },
    { content: "Innovation Wall", avgTime: 3.9, visitors: 112 },
    { content: "Networking", avgTime: 3.5, visitors: 198 },
    { content: "Treasure Hunt", avgTime: 3.1, visitors: 156 },
  ]

  // ROI comparison data
  const roiComparisonData = [
    {
      method: "GKLS AR",
      costPerLead: 145,
      engagementTime: 4.2,
      conversionRate: 34,
      leadsPerHour: 36,
    },
    {
      method: "Traditional Booth",
      costPerLead: 380,
      engagementTime: 0.75,
      conversionRate: 12,
      leadsPerHour: 14,
    },
  ]

  // Lead quality distribution
  const leadQualityData = [
    { quality: "Hot (>5min)", value: 98, percentage: 34 },
    { quality: "Warm (3-5min)", value: 112, percentage: 39 },
    { quality: "Cool (<3min)", value: 76, percentage: 27 },
  ]

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAnalytics((prev) => ({
        ...prev,
        totalVisitors: prev.totalVisitors + Math.floor(Math.random() * 5),
        activeEngagement: prev.activeEngagement + Math.floor(Math.random() * 3),
        sponsorInteractions: prev.sponsorInteractions + Math.floor(Math.random() * 2),
        leadsCaptured: prev.leadsCaptured + (Math.random() > 0.7 ? 1 : 0),
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const engagementRate = ((analytics.activeEngagement / analytics.totalVisitors) * 100).toFixed(1)
  const costSavings = ((380 - analytics.costPerLead) / 380 * 100).toFixed(0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">ROI Analytics Dashboard</h2>
          <p className="text-muted-foreground">Comprehensive sponsor engagement & ROI metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="text-sm">
            Live
            <span className="ml-2 inline-block w-2 h-2 bg-chart-3 rounded-full animate-pulse" />
          </Badge>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="realtime">Real-Time</TabsTrigger>
          <TabsTrigger value="sponsors">Sponsor ROI</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="leads">Lead Quality</TabsTrigger>
          <TabsTrigger value="ar">AR Performance</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Visitors"
              value={analytics.totalVisitors.toLocaleString()}
              change={12.5}
              icon={Users}
            />
            <StatCard
              title="Active Engagement"
              value={`${engagementRate}%`}
              change={8.2}
              icon={MousePointerClick}
              target={50}
              current={parseFloat(engagementRate)}
            />
            <StatCard
              title="Avg. Engagement Time"
              value={analytics.avgEngagementTime}
              suffix=" min"
              change={15.3}
              icon={Clock}
              target={3}
              current={analytics.avgEngagementTime}
            />
            <StatCard
              title="ROI Multiplier"
              value={`${analytics.roiMultiplier}x`}
              change={24.7}
              icon={TrendingUp}
              target={2}
              current={analytics.roiMultiplier}
            />
          </div>

          {/* Key ROI Metrics Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-gradient-to-br from-chart-3/20 to-chart-3/20 border-chart-3/30">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-chart-3" />
                  Cost Savings
                </CardTitle>
                <CardDescription>vs Traditional Methods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-chart-3">-{costSavings}%</div>
                <p className="text-sm text-muted-foreground mt-2">
                  R235 saved per lead
                </p>
                <Progress value={Number(costSavings)} className="mt-4 h-3" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-accent/20 to-accent/20 border-accent/30">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-accent" />
                  Conversion Rate
                </CardTitle>
                <CardDescription>Visitor to Lead Ratio</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-accent">{analytics.conversionRate}%</div>
                <p className="text-sm text-muted-foreground mt-2">
                  {analytics.leadsCaptured} qualified leads
                </p>
                <Progress value={(analytics.conversionRate / 50) * 100} className="mt-4 h-3" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/20 to-primary/20 border-primary/30">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  Cost Per Lead
                </CardTitle>
                <CardDescription>Target: &lt; R200</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-primary">R{analytics.costPerLead}</div>
                <p className="text-sm text-muted-foreground mt-2">
                  27.5% below target
                </p>
                <Progress value={100 - (analytics.costPerLead / 200) * 100} className="mt-4 h-3" />
              </CardContent>
            </Card>
          </div>

          {/* ROI Comparison Chart */}
          <Card>
            <CardHeader>
              <CardTitle>ROI Comparison: AR vs Traditional</CardTitle>
              <CardDescription>Key metrics comparison showing AR advantage</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={roiComparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="method" stroke="hsl(var(--foreground))" />
                  <YAxis stroke="hsl(var(--foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="costPerLead" fill={COLORS.chart1} name="Cost Per Lead (R)" />
                  <Bar dataKey="conversionRate" fill={COLORS.chart2} name="Conversion Rate (%)" />
                  <Bar dataKey="leadsPerHour" fill={COLORS.chart3} name="Leads Per Hour" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Real-Time Tab */}
        <TabsContent value="realtime" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <StatCard
              title="Current Visitors"
              value={analytics.activeEngagement}
              icon={Activity}
              change={5.2}
            />
            <StatCard
              title="AR Sessions Active"
              value={Math.floor(analytics.activeEngagement * 0.78)}
              icon={Zap}
              change={8.4}
            />
            <StatCard
              title="Sponsor Interactions"
              value={analytics.sponsorInteractions}
              icon={MousePointerClick}
              change={12.1}
            />
            <StatCard
              title="Leads Today"
              value={analytics.leadsCaptured}
              icon={Target}
              change={18.7}
            />
          </div>

          {/* Hourly Activity Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Real-Time Hourly Activity</CardTitle>
              <CardDescription>Visitor engagement throughout the day</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={hourlyData}>
                  <defs>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.chart1} stopOpacity={0.8} />
                      <stop offset="95%" stopColor={COLORS.chart1} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.chart2} stopOpacity={0.8} />
                      <stop offset="95%" stopColor={COLORS.chart2} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorAR" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.chart3} stopOpacity={0.8} />
                      <stop offset="95%" stopColor={COLORS.chart3} stopOpacity={0} />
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
                    dataKey="visitors"
                    stroke={COLORS.chart1}
                    fillOpacity={1}
                    fill="url(#colorVisitors)"
                    name="Visitors"
                  />
                  <Area
                    type="monotone"
                    dataKey="engagement"
                    stroke={COLORS.chart2}
                    fillOpacity={1}
                    fill="url(#colorEngagement)"
                    name="Engaged"
                  />
                  <Area
                    type="monotone"
                    dataKey="arUsage"
                    stroke={COLORS.chart3}
                    fillOpacity={1}
                    fill="url(#colorAR)"
                    name="AR Users"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Engagement Funnel */}
          <Card>
            <CardHeader>
              <CardTitle>Engagement Funnel</CardTitle>
              <CardDescription>Visitor journey from app open to lead capture</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {arFunnelData.map((stage, index) => (
                  <div key={stage.stage} className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{stage.stage}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">
                          {stage.value.toLocaleString()} users
                        </span>
                        <Badge variant="secondary">{stage.percentage}%</Badge>
                      </div>
                    </div>
                    <Progress value={stage.percentage} className="h-8" />
                    {index < arFunnelData.length - 1 && (
                      <div className="absolute left-1/2 -bottom-3 transform -translate-x-1/2">
                        <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-muted-foreground" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sponsor ROI Tab */}
        <TabsContent value="sponsors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sponsor Booth Performance</CardTitle>
              <CardDescription>Individual sponsor ROI metrics and engagement</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={sponsorBoothData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--foreground))" />
                  <YAxis dataKey="name" type="category" width={150} stroke="hsl(var(--foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="visits" fill={COLORS.chart1} name="Visits" />
                  <Bar dataKey="leads" fill={COLORS.chart2} name="Leads" />
                  <Bar dataKey="dwellTime" fill={COLORS.chart3} name="Dwell Time (min)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Sponsor Details Table */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Sponsor Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sponsorBoothData.map((sponsor, index) => (
                  <Card key={sponsor.name} className="bg-card/50">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-lg">{sponsor.name}</h4>
                          <p className="text-sm text-muted-foreground">Booth #{index + 1}</p>
                        </div>
                        <Badge
                          className={
                            sponsor.roi >= 3
                              ? "bg-chart-3"
                              : sponsor.roi >= 2
                              ? "bg-accent"
                              : "bg-orange-500"
                          }
                        >
                          {sponsor.roi}x ROI
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-2xl font-bold text-primary">{sponsor.visits}</p>
                          <p className="text-xs text-muted-foreground">Total Visits</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-accent">{sponsor.dwellTime} min</p>
                          <p className="text-xs text-muted-foreground">Avg. Dwell Time</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-chart-3">{sponsor.leads}</p>
                          <p className="text-xs text-muted-foreground">Leads Captured</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span>Conversion Rate</span>
                          <span>{((sponsor.leads / sponsor.visits) * 100).toFixed(1)}%</span>
                        </div>
                        <Progress value={(sponsor.leads / sponsor.visits) * 100} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Engagement Tab */}
        <TabsContent value="engagement" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Engagement Distribution Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Engagement Distribution</CardTitle>
                <CardDescription>Time spent by activity type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={engagementDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {engagementDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={Object.values(COLORS)[index + 5]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Dwell Time by Content */}
            <Card>
              <CardHeader>
                <CardTitle>Average Dwell Time</CardTitle>
                <CardDescription>Time spent per content type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={dwellTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="content" stroke="hsl(var(--foreground))" angle={-45} textAnchor="end" height={100} />
                    <YAxis stroke="hsl(var(--foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="avgTime" fill={COLORS.chart4} name="Avg. Time (min)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Engagement Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Engagement Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {dwellTimeData.map((item) => (
                <div key={item.content}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-medium">{item.content}</span>
                      <span className="text-sm text-muted-foreground ml-3">
                        {item.visitors} visitors
                      </span>
                    </div>
                    <span className="text-lg font-bold">{item.avgTime} min</span>
                  </div>
                  <Progress value={(item.avgTime / 6) * 100} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Lead Quality Tab */}
        <TabsContent value="leads" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-red-500" />
                  Hot Leads
                </CardTitle>
                <CardDescription>&gt;5 min engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-red-500">98</div>
                <p className="text-sm text-muted-foreground mt-2">34% of total leads</p>
                <Badge className="mt-3 bg-red-500">High Value</Badge>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-yellow-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-yellow-500" />
                  Warm Leads
                </CardTitle>
                <CardDescription>3-5 min engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-yellow-500">112</div>
                <p className="text-sm text-muted-foreground mt-2">39% of total leads</p>
                <Badge className="mt-3 bg-yellow-500">Medium Value</Badge>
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
                <div className="text-4xl font-bold text-accent">76</div>
                <p className="text-sm text-muted-foreground mt-2">27% of total leads</p>
                <Badge className="mt-3 bg-accent">Follow-up</Badge>
              </CardContent>
            </Card>
          </div>

          {/* Lead Quality Distribution */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Lead Quality Distribution</CardTitle>
                <CardDescription>Based on engagement time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={leadQualityData}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ quality, percentage }) => `${quality}: ${percentage}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      <Cell fill="hsl(0, 84%, 60%)" />
                      <Cell fill="hsl(38, 92%, 50%)" />
                      <Cell fill="hsl(220, 70%, 50%)" />
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lead Quality Insights</CardTitle>
                <CardDescription>Key observations and recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-chart-3/10 border border-chart-3/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-chart-3 mt-0.5" />
                    <div>
                      <p className="font-semibold text-chart-3">34% Hot Leads</p>
                      <p className="text-sm text-muted-foreground">
                        High engagement (5+ min) indicates strong interest. Priority follow-up recommended.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Activity className="w-5 h-5 text-yellow-500 mt-0.5" />
                    <div>
                      <p className="font-semibold text-yellow-500">39% Warm Leads</p>
                      <p className="text-sm text-muted-foreground">
                        Moderate engagement (3-5 min). Nurture with targeted content.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="font-semibold text-accent">27% Cool Leads</p>
                      <p className="text-sm text-muted-foreground">
                        Brief engagement (&lt;3 min). Retarget with email campaigns.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Export Lead Data to CRM
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* AR Performance Tab */}
        <TabsContent value="ar" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              title="AR Usage Rate"
              value={`${analytics.arUsageRate}%`}
              change={11.2}
              icon={Eye}
            />
            <StatCard
              title="AR Session Duration"
              value={3.8}
              suffix=" min"
              change={19.4}
              icon={Clock}
            />
            <StatCard
              title="AR Feature Adoption"
              value="92%"
              change={7.8}
              icon={TrendingUp}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>AR Feature Performance</CardTitle>
              <CardDescription>Adoption and engagement by AR feature</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Venue Navigation</span>
                  <span className="font-medium">89% adoption</span>
                </div>
                <Progress value={89} className="h-3" />
                <p className="text-xs text-muted-foreground">
                  Most popular feature - 754 users, 3.2 min avg. session
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Badge Scanner</span>
                  <span className="font-medium">81% adoption</span>
                </div>
                <Progress value={81} className="h-3" />
                <p className="text-xs text-muted-foreground">
                  Strong networking tool - 686 users, 389 connections made
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Sponsor AR Experiences</span>
                  <span className="font-medium">76% adoption</span>
                </div>
                <Progress value={76} className="h-3" />
                <p className="text-xs text-muted-foreground">
                  High ROI driver - 644 users, 4.8 min avg. dwell time
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">AR Treasure Hunt</span>
                  <span className="font-medium">64% adoption</span>
                </div>
                <Progress value={64} className="h-3" />
                <p className="text-xs text-muted-foreground">
                  Engagement booster - 542 users, 156 completions
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">AR Research Posters</span>
                  <span className="font-medium">58% adoption</span>
                </div>
                <Progress value={58} className="h-3" />
                <p className="text-xs text-muted-foreground">
                  Educational content - 491 users, 126 PDF downloads
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

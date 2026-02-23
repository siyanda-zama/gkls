"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
} from "lucide-react"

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

export function AnalyticsDashboard() {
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

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAnalytics((prev) => ({
        ...prev,
        totalVisitors: prev.totalVisitors + Math.floor(Math.random() * 5),
        activeEngagement: prev.activeEngagement + Math.floor(Math.random() * 3),
        sponsorInteractions: prev.sponsorInteractions + Math.floor(Math.random() * 2),
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const engagementRate = ((analytics.activeEngagement / analytics.totalVisitors) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Real-time ROI metrics for GKLS 2025</p>
        </div>
        <Badge variant="secondary" className="text-sm">
          Live
          <span className="ml-2 inline-block w-2 h-2 bg-chart-3 rounded-full animate-pulse" />
        </Badge>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="roi">ROI Metrics</TabsTrigger>
          <TabsTrigger value="ar">AR Performance</TabsTrigger>
        </TabsList>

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

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="bg-gradient-to-br from-primary/20 to-accent/20 border-primary/30">
              <CardHeader>
                <CardTitle className="text-lg">Engagement Target</CardTitle>
                <CardDescription>≥3 minutes per interaction</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">
                  {analytics.avgEngagementTime >= 3 ? "✓ ACHIEVED" : "In Progress"}
                </div>
                <Progress value={(analytics.avgEngagementTime / 3) * 100} className="mt-4" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-accent/20 to-chart-3/20 border-accent/30">
              <CardHeader>
                <CardTitle className="text-lg">Cost Per Lead</CardTitle>
                <CardDescription>Target: &lt; R200</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-accent">
                  R{analytics.costPerLead}
                </div>
                <Progress
                  value={100 - (analytics.costPerLead / 200) * 100}
                  className="mt-4"
                />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-chart-3/20 to-chart-4/20 border-chart-3/30">
              <CardHeader>
                <CardTitle className="text-lg">Conversion Rate</CardTitle>
                <CardDescription>Target: ≥30% SQLs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-chart-3">
                  {analytics.conversionRate}%
                </div>
                <Progress value={(analytics.conversionRate / 30) * 100} className="mt-4" />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Sponsor Interactions"
              value={analytics.sponsorInteractions}
              change={18.4}
              icon={MousePointerClick}
            />
            <StatCard
              title="Treasure Hunt Completions"
              value={analytics.treasureHuntCompletions}
              change={22.1}
              icon={Award}
            />
            <StatCard
              title="Networking Connections"
              value={analytics.networkingConnections}
              change={14.7}
              icon={Users}
            />
            <StatCard
              title="Share Rate"
              value={`${analytics.shareRate}%`}
              change={9.3}
              icon={Share2}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Engagement Breakdown</CardTitle>
              <CardDescription>Where attendees spend their time</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>AR Navigation</span>
                  <span className="font-medium">32%</span>
                </div>
                <Progress value={32} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Sponsor Booths</span>
                  <span className="font-medium">28%</span>
                </div>
                <Progress value={28} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Networking</span>
                  <span className="font-medium">24%</span>
                </div>
                <Progress value={24} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Treasure Hunt</span>
                  <span className="font-medium">16%</span>
                </div>
                <Progress value={16} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roi" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StatCard
              title="Leads Captured"
              value={analytics.leadsCaptured}
              change={16.8}
              icon={Target}
            />
            <StatCard
              title="Cost Per Lead"
              value={analytics.costPerLead}
              prefix="R"
              change={-12.3}
              icon={DollarSign}
            />
            <StatCard
              title="ROI vs Traditional"
              value={`${analytics.roiMultiplier}x`}
              change={28.5}
              icon={TrendingUp}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>ROI Comparison</CardTitle>
              <CardDescription>AR-powered vs traditional booth activations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">GKLS AR Experience</span>
                    <span className="text-sm font-bold text-primary">R145 per lead</span>
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">
                    4.2 min engagement • 34% conversion
                  </div>
                  <Progress value={72} className="h-3" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">
                      Traditional Booth
                    </span>
                    <span className="text-sm text-muted-foreground">R380 per lead</span>
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">
                    45 sec engagement • 12% conversion
                  </div>
                  <Progress value={28} className="h-3" />
                </div>

                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Cost Savings</span>
                    <span className="text-2xl font-bold text-chart-3">-62%</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    R235 saved per lead compared to traditional methods
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ar" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
              <CardDescription>Most popular AR experiences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Venue Navigation</span>
                  <span className="font-medium">89% adoption</span>
                </div>
                <Progress value={89} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Sponsor AR Experiences</span>
                  <span className="font-medium">76% adoption</span>
                </div>
                <Progress value={76} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>AR Treasure Hunt</span>
                  <span className="font-medium">64% adoption</span>
                </div>
                <Progress value={64} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Badge Scanner</span>
                  <span className="font-medium">81% adoption</span>
                </div>
                <Progress value={81} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Download, TrendingUp, Users, Leaf, Calendar, Award } from "lucide-react"
import { getPuravankaraTotalStats, puravankaraDistricts } from "@/lib/puravankara-eco-club-data"
import dynamic from "next/dynamic"

// Lazy load charts - prevents 500KB+ JS blocking on 3G
const LazyMonthlyProgressChart = dynamic(
  () => import("@/components/analytics-charts").then(m => ({ default: m.MonthlyProgressChart })),
  { loading: () => <ChartSkeleton />, ssr: false }
)
const LazyDistrictComparisonChart = dynamic(
  () => import("@/components/analytics-charts").then(m => ({ default: m.DistrictComparisonChart })),
  { loading: () => <ChartSkeleton />, ssr: false }
)
const LazyActivityTypeDistribution = dynamic(
  () => import("@/components/analytics-charts").then(m => ({ default: m.ActivityTypeDistribution })),
  { loading: () => <ChartSkeleton />, ssr: false }
)
const LazyStudentParticipationChart = dynamic(
  () => import("@/components/analytics-charts").then(m => ({ default: m.StudentParticipationChart })),
  { loading: () => <ChartSkeleton />, ssr: false }
)

export default function ReportsPage() {
  const stats = getPuravankaraTotalStats()
  const [mounted, setMounted] = useState(false)
  const coveragePercent = Math.round((stats.activeClubs / stats.totalProjects) * 100)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleExport = () => {
    const csvData = [
      ["Metric", "Value"],
      ["Total Projects", stats.totalProjects],
      ["Active Clubs", stats.activeClubs],
      ["Total Activities", stats.totalActivities],
      ["Total Participants", stats.totalParticipation],
      ["Coverage Rate", `${coveragePercent}%`],
      ["Date Generated", new Date().toLocaleString()]
    ]
    const csvContent = csvData.map(row => row.join(",")).join("\n")
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `puravankara-report-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-4 sm:py-6 lg:px-8 lg:py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 rounded bg-muted w-1/3"></div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[...Array(4)].map((_, i) => <div key={i} className="h-20 rounded bg-muted"></div>)}
            </div>
            <div className="h-64 rounded bg-muted"></div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-4 sm:py-6 lg:px-8 lg:py-8">
        {/* Header - Stacks on mobile, 44px button */}
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <h1 className="text-xl font-bold leading-tight text-foreground sm:text-2xl">
              Reports
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              Comprehensive insights into Puravankara Activity Tracker performance
            </p>
          </div>
          <Button
            onClick={handleExport}
            className="h-11 min-h- gap-2 bg-green-700 hover:bg-green-800 sm:h-10"
          >
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>

        {/* Key Metrics - 2 col mobile, 4 col desktop, 44px+ cards */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <MetricCard
            icon={<TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />}
            label="Total Projects"
            value={stats.totalProjects}
          />
          <MetricCard
            icon={<Leaf className="h-4 w-4 sm:h-5 sm:w-5" />}
            label="Active Clubs"
            value={stats.activeClubs}
          />
          <MetricCard
            icon={<Calendar className="h-4 w-4 sm:h-5 sm:w-5" />}
            label="Total Activities"
            value={stats.totalActivities}
          />
          <MetricCard
            icon={<Users className="h-4 w-4 sm:h-5 sm:w-5" />}
            label="Participants"
            value={stats.totalParticipation.toLocaleString()}
          />
        </div>

        {/* Tabs - Horizontal scroll on 320px, grid on sm+ */}
        <Tabs defaultValue="overview" className="space-y-4">
          <div className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <TabsList className="inline-flex h-11 min-h- w-auto bg-card p-1 sm:h-10">
              <TabsTrigger value="overview" className="min-h- px-3 text-xs sm:px-4 sm:text-sm">
                Overview
              </TabsTrigger>
              <TabsTrigger value="trends" className="min-h- px-3 text-xs sm:px-4 sm:text-sm">
                Trends
              </TabsTrigger>
              <TabsTrigger value="districts" className="min-h- px-3 text-xs sm:px-4 sm:text-sm">
                Districts
              </TabsTrigger>
              <TabsTrigger value="activities" className="min-h- px-3 text-xs sm:px-4 sm:text-sm">
                Activities
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <Card className="min-w-0">
                <CardContent className="p-3 sm:p-4 md:p-6">
                  <LazyMonthlyProgressChart />
                </CardContent>
              </Card>
              <Card className="min-w-0">
                <CardContent className="p-3 sm:p-4 md:p-6">
                  <LazyActivityTypeDistribution />
                </CardContent>
              </Card>
            </div>
            <Card className="min-w-0">
              <CardContent className="p-3 sm:p-4 md:p-6">
                <LazyDistrictComparisonChart />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-4">
            <Card className="min-w-0">
              <CardContent className="p-3 sm:p-4 md:p-6">
                <LazyMonthlyProgressChart />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg">Key Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 p-4 pt-0 sm:p-6 sm:pt-0">
                <InsightRow
                  icon={<TrendingUp className="h-5 w-5 text-green-600" />}
                  title="Activity Growth"
                  desc="Activity participation has grown by 18.5% over the last 6 months, with December showing the highest engagement."
                />
                <InsightRow
                  icon={<Award className="h-5 w-5 text-green-600" />}
                  title="Top Performing District"
                  desc="Bengaluru East leads with the highest number of activities and participation rate."
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="districts" className="space-y-4">
            <Card className="min-w-0">
              <CardContent className="p-3 sm:p-4 md:p-6">
                <LazyDistrictComparisonChart />
              </CardContent>
            </Card>
            <Card className="min-w-0">
              <CardContent className="p-3 sm:p-4 md:p-6">
                <LazyStudentParticipationChart />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg">District-wise Detailed Analysis</CardTitle>
              </CardHeader>
              <CardContent className="p-0 sm:p-6 sm:pt-0">
                {/* Mobile: Cards, Desktop: Table */}
                <div className="block sm:hidden space-y-3 p-4">
                  {puravankaraDistricts.map((district, idx) => (
                    <div key={idx} className="rounded-lg border p-3 text-sm">
                      <div className="mb-2 flex items-center justify-between">
                        <p className="font-medium">{district.district}</p>
                        <span className="inline-flex h-6 items-center rounded-full bg-green-100 px-2 text-xs font-medium text-green-700">
                          {Math.round((district.activeClubs / district.projects) * 100)}%
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                        <span>Projects: <b className="text-foreground">{district.projects}</b></span>
                        <span>Clubs: <b className="text-foreground">{district.activeClubs}</b></span>
                        <span>Activities: <b className="text-foreground">{district.activities}</b></span>
                        <span>People: <b className="text-foreground">{district.participants.toLocaleString()}</b></span>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Desktop table */}
                <div className="hidden overflow-x-auto sm:block">
                  <table className="w-full text-sm">
                    <thead className="border-b">
                      <tr className="text-left">
                        <th className="min-w- pb-3 font-medium">District</th>
                        <th className="pb-3 text-center font-medium">Projects</th>
                        <th className="pb-3 text-center font-medium">Active Clubs</th>
                        <th className="pb-3 text-center font-medium">Activities</th>
                        <th className="pb-3 text-center font-medium">Participants</th>
                        <th className="pb-3 text-center font-medium">Coverage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {puravankaraDistricts.map((district, idx) => (
                        <tr key={idx} className="h-11 hover:bg-muted/50">
                          <td className="py-2 font-medium">{district.district}</td>
                          <td className="py-2 text-center">{district.projects}</td>
                          <td className="py-2 text-center">{district.activeClubs}</td>
                          <td className="py-2 text-center">{district.activities}</td>
                          <td className="py-2 text-center">{district.participants.toLocaleString()}</td>
                          <td className="py-2 text-center">
                            <span className="inline-flex h-6 items-center rounded-full bg-green-100 px-2 text-xs font-medium text-green-700">
                              {Math.round((district.activeClubs / district.projects) * 100)}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activities" className="space-y-4">
            <Card className="min-w-0">
              <CardContent className="p-3 sm:p-4 md:p-6">
                <LazyActivityTypeDistribution />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg">Activity Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
                <p className="text-sm text-muted-foreground mb-3">
                  Based on current trends and participation rates, we recommend:
                </p>
                <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                  <li>Increase focus on Water Conservation programs</li>
                  <li>Promote Cleanliness Drives in districts with lower participation</li>
                  <li>Organize inter-district competitions to boost engagement</li>
                  <li>Provide additional resources to pending and inactive communities</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}

// Helper Components
function MetricCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number | string }) {
  return (
    <Card>
      <CardContent className="p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground sm:text-sm">{label}</p>
            <p className="font-mono text-lg font-bold leading-none text-foreground sm:text-2xl">
              {value}
            </p>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 sm:h-10 sm:w-10">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function InsightRow({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-xs text-muted-foreground sm:text-sm">{desc}</p>
      </div>
    </div>
  )
}

function ChartSkeleton() {
  return (
    <div className="flex h- w-full items-center justify-center rounded-lg bg-muted/30 sm:h- md:h-">
      <div className="flex flex-col items-center gap-2 text-muted-foreground">
        <TrendingUp className="h-8 w-8 animate-pulse" />
        <span className="text-xs">Loading chart...</span>
      </div>
    </div>
  )
}

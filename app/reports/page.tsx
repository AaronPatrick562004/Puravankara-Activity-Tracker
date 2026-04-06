"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Download, TrendingUp, Users, Leaf, Calendar, Award } from "lucide-react"
import { getPuravankaraTotalStats, puravankaraDistricts } from "@/lib/puravankara-eco-club-data"
import {
  MonthlyProgressChart,
  DistrictComparisonChart,
  ActivityTypeDistribution,
  StudentParticipationChart,
} from "@/components/analytics-charts"

export default function ReportsPage() {
  const stats = getPuravankaraTotalStats()
  const [mounted, setMounted] = useState(false)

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
      ["Coverage Rate", `${Math.round((stats.activeClubs / stats.totalProjects) * 100)}%`],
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
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="mx-auto px-4 py-8 lg:max-w-7xl">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="h-72 bg-gray-200 rounded"></div>
              <div className="h-72 bg-gray-200 rounded"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="mx-auto px-4 py-8 lg:max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600 mt-1">Comprehensive insights into Puravankara Activity Tracker performance</p>
          </div>
          <Button onClick={handleExport} className="gap-2 bg-green-700 hover:bg-green-800">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>

        {/* Key Metrics Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Projects</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalProjects}</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Clubs</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.activeClubs}</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Leaf className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Activities</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalActivities}</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Participants</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalParticipation.toLocaleString()}</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Users className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for different reports */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="bg-white border">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="districts">District Analysis</TabsTrigger>
            <TabsTrigger value="activities">Activity Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <MonthlyProgressChart />
              <ActivityTypeDistribution />
            </div>
            <DistrictComparisonChart />
          </TabsContent>

          <TabsContent value="trends" className="space-y-4">
            <MonthlyProgressChart />
            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-semibold">Activity Growth</p>
                      <p className="text-sm text-gray-600">
                        Activity participation has grown by 18.5% over the last 6 months,
                        with December showing the highest engagement.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-semibold">Top Performing District</p>
                      <p className="text-sm text-gray-600">
                        Bengaluru East leads with the highest number of activities and participation rate.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="districts" className="space-y-4">
            <DistrictComparisonChart />
            <StudentParticipationChart />
            <Card>
              <CardHeader>
                <CardTitle>District-wise Detailed Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b">
                      <tr className="text-left">
                        <th className="pb-2 font-medium">District</th>
                        <th className="pb-2 font-medium text-center">Projects</th>
                        <th className="pb-2 font-medium text-center">Active Clubs</th>
                        <th className="pb-2 font-medium text-center">Activities</th>
                        <th className="pb-2 font-medium text-center">Participants</th>
                        <th className="pb-2 font-medium text-center">Coverage</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y">
                      {puravankaraDistricts.map((district, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="py-2 font-medium">{district.district}</td>
                          <td className="py-2 text-center">{district.projects}</td>
                          <td className="py-2 text-center">{district.activeClubs}</td>
                          <td className="py-2 text-center">{district.activities}</td>
                          <td className="py-2 text-center">{district.participants.toLocaleString()}</td>
                          <td className="py-2 text-center">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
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
            <ActivityTypeDistribution />
            <Card>
              <CardHeader>
                <CardTitle>Activity Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">
                    Based on current trends and participation rates, we recommend:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
                    <li>Increase focus on Water Conservation programs</li>
                    <li>Promote Cleanliness Drives in districts with lower participation</li>
                    <li>Organize inter-district competitions to boost engagement</li>
                    <li>Provide additional resources to pending and inactive communities</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
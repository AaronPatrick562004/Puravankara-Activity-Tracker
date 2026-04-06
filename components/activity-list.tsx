"use client"

import { useState, useEffect } from "react"
import { Calendar, Users, Activity } from "lucide-react"
import { getRecentActivities } from "@/lib/puravankara-eco-club-data"

export default function ActivityList() {
  const activities = getRecentActivities()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Consistent date format that works on both server and client
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    // Use UTC methods to ensure consistency
    const day = date.getUTCDate().toString().padStart(2, '0')
    const month = (date.getUTCMonth() + 1).toString().padStart(2, '0')
    const year = date.getUTCFullYear()
    return `${day}/${month}/${year}`
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-700'
      case 'ongoing': return 'bg-blue-100 text-blue-700'
      case 'upcoming': return 'bg-amber-100 text-amber-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  // Show loading state while mounting
  if (!mounted) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-green-50 to-green-50/50">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <Activity className="h-5 w-5 text-green-600" />
            Recent Activities
          </h3>
        </div>
        <div className="p-8 text-center text-gray-500">
          Loading activities...
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-green-50 to-green-50/50">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <Activity className="h-5 w-5 text-green-600" />
          Recent Activities
        </h3>
      </div>
      
      <div className="divide-y divide-gray-50">
        {activities.map((activity) => (
          <div key={activity.id} className="p-4 hover:bg-green-50/30 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-gray-900 text-sm">{activity.title}</h4>
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(activity.status)}`}>
                {activity.status}
              </span>
            </div>
            
            <p className="text-xs text-gray-600 mb-2">{activity.project}</p>
            
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span suppressHydrationWarning>{formatDate(activity.date)}</span>
              </div>
              {activity.participants > 0 && (
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  <span>{activity.participants} participants</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-3 bg-gray-50 border-t border-gray-100">
        <button className="w-full text-center text-xs text-green-600 hover:text-green-700 font-medium">
          View all activities →
        </button>
      </div>
    </div>
  )
}
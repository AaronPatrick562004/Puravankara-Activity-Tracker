"use client"

import { useState } from "react"
import { puravankaraProjects } from "@/lib/puravankara-eco-club-data"
import { CheckCircle, XCircle, Clock } from "lucide-react"

export default function SchoolListTable() {
  const [searchTerm, setSearchTerm] = useState("")
  
  const filteredProjects = puravankaraProjects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.district.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'active': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'inactive': return <XCircle className="h-4 w-4 text-red-600" />
      default: return <Clock className="h-4 w-4 text-amber-600" />
    }
  }

  const getStatusText = (status: string) => {
    switch(status) {
      case 'active': return 'Active'
      case 'inactive': return 'Inactive'
      default: return 'Pending'
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-green-50 to-green-50/50">
        <h3 className="font-semibold text-gray-900">Puravankara Communities</h3>
        <p className="text-xs text-gray-600 mt-1">Activity tracking status across all projects</p>
      </div>
      
      <div className="p-3 border-b border-gray-100">
        <input
          type="text"
          placeholder="Search by community, location, or district..."
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Community</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">District</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Activities</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Participants</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredProjects.map((project) => (
              <tr key={project.id} className="hover:bg-green-50/30 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">{project.name}</td>
                <td className="px-4 py-3 text-gray-600">{project.location}</td>
                <td className="px-4 py-3 text-gray-600">{project.district}</td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    {getStatusIcon(project.status)}
                    <span className="text-xs">{getStatusText(project.status)}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center font-medium text-green-600">{project.activities}</td>
                <td className="px-4 py-3 text-center text-gray-600">{project.participants}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-3 bg-gray-50 border-t border-gray-100 text-center text-xs text-gray-500">
        Showing {filteredProjects.length} of {puravankaraProjects.length} communities
      </div>
    </div>
  )
}
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { puravankaraDistricts } from "@/lib/puravankara-eco-club-data"

export function DistrictTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">District-wise Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b">
              <tr className="text-left">
                <th className="pb-2 font-medium">District</th>
                <th className="pb-2 font-medium">Projects</th>
                <th className="pb-2 font-medium">Active Clubs</th>
                <th className="pb-2 font-medium">Activities</th>
                <th className="pb-2 font-medium">Participants</th>
                <th className="pb-2 font-medium">Coverage</th>
               </tr>
            </thead>
            <tbody className="divide-y">
              {puravankaraDistricts.map((district, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="py-2 font-medium">{district.district}</td>
                  <td className="py-2">{district.projects}</td>
                  <td className="py-2">{district.activeClubs}</td>
                  <td className="py-2">{district.activities}</td>
                  <td className="py-2">{district.participants.toLocaleString()}</td>
                  <td className="py-2">
                    <div className="flex items-center gap-2">
                      <Progress 
                        value={(district.activeClubs / district.projects) * 100} 
                        className="h-2 w-20"
                      />
                      <span className="text-xs text-gray-500">
                        {Math.round((district.activeClubs / district.projects) * 100)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { puravankaraProjects } from "@/lib/puravankara-eco-club-data"
import { Calendar, Upload, X } from "lucide-react"

interface ActivityLogFormProps {
  projectId?: string
  onSuccess?: () => void
  onCancel?: () => void
}

export default function ActivityLogForm({ projectId, onSuccess, onCancel }: ActivityLogFormProps) {
  const [selectedProject, setSelectedProject] = useState(projectId || "")
  const [activityType, setActivityType] = useState("")
  const [description, setDescription] = useState("")
  const [participants, setParticipants] = useState("")
  const [activityDate, setActivityDate] = useState("")
  const [photos, setPhotos] = useState<File[]>([])
  const [loading, setLoading] = useState(false)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setPhotos([...photos, ...Array.from(e.target.files)])
    }
  }

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      console.log({
        projectId: selectedProject,
        activityType,
        description,
        participants: parseInt(participants),
        activityDate,
        photos: photos.map(f => f.name)
      })
      setLoading(false)
      onSuccess?.()
    }, 1000)
  }

  return (
    <Card className="border-green-100">
      <CardHeader className="bg-gradient-to-r from-green-50 to-green-50/50">
        <CardTitle className="text-lg">Log New Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="project">Project / Community</Label>
            <Select value={selectedProject} onValueChange={setSelectedProject} required>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select a community" />
              </SelectTrigger>
              <SelectContent>
                {puravankaraProjects.map((project) => (
                  <SelectItem key={project.id} value={project.id.toString()}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="activityType">Activity Type</Label>
            <Select value={activityType} onValueChange={setActivityType} required>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select activity type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tree-plantation">Tree Plantation</SelectItem>
                <SelectItem value="waste-management">Waste Management</SelectItem>
                <SelectItem value="water-conservation">Water Conservation</SelectItem>
                <SelectItem value="energy-saving">Energy Saving</SelectItem>
                <SelectItem value="cleanliness">Cleanliness Drive</SelectItem>
                <SelectItem value="awareness">Awareness Program</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="activityDate">Activity Date</Label>
            <div className="relative mt-1">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="date"
                id="activityDate"
                value={activityDate}
                onChange={(e) => setActivityDate(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="participants">Number of Participants</Label>
            <Input
              type="number"
              id="participants"
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
              placeholder="Enter number of participants"
              className="mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Activity Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the activity, impact, and key highlights..."
              className="mt-1"
              rows={4}
              required
            />
          </div>

          <div>
            <Label>Photos (Optional)</Label>
            <div className="mt-1 flex items-center gap-4">
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <div className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                  <Upload className="h-4 w-4" />
                  <span className="text-sm">Upload Photos</span>
                </div>
              </label>
            </div>
            {photos.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {photos.map((photo, idx) => (
                  <div key={idx} className="relative">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                      <span className="text-xs text-gray-500">{photo.name.slice(0, 10)}...</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading} className="bg-green-700 hover:bg-green-800">
              {loading ? "Submitting..." : "Submit Activity"}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
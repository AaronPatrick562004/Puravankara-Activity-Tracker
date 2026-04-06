// Puravankara Activity Tracker Data
// Complete data file with all required exports

export interface Project {
  id: number
  name: string
  location: string
  district: string
  ecoClubFormed: boolean
  activities: number
  participants: number
  status: "active" | "inactive" | "pending"
}

export interface DistrictData {
  district: string
  projects: number
  activeClubs: number
  activities: number
  participants: number
}

export interface Stats {
  totalProjects: number
  activeClubs: number
  totalActivities: number
  totalParticipation: number
}

export interface MonthlyProgress {
  month: string
  activities: number
  participation: number
}

// Puravankara Projects Data
export const puravankaraProjects: Project[] = [
  {
    id: 1,
    name: "Purva Heights",
    location: "Whitefield",
    district: "Bengaluru East",
    ecoClubFormed: true,
    activities: 24,
    participants: 345,
    status: "active"
  },
  {
    id: 2,
    name: "Purva Palm Tree",
    location: "Electronic City",
    district: "Bengaluru South",
    ecoClubFormed: true,
    activities: 18,
    participants: 278,
    status: "active"
  },
  {
    id: 3,
    name: "Purva Wilton Park",
    location: "Hennur",
    district: "Bengaluru North",
    ecoClubFormed: true,
    activities: 31,
    participants: 412,
    status: "active"
  },
  {
    id: 4,
    name: "Purva Riviera",
    location: "Marathahalli",
    district: "Bengaluru East",
    ecoClubFormed: false,
    activities: 8,
    participants: 95,
    status: "inactive"
  },
  {
    id: 5,
    name: "Purva Skywood",
    location: "JP Nagar",
    district: "Bengaluru South",
    ecoClubFormed: true,
    activities: 22,
    participants: 298,
    status: "active"
  },
  {
    id: 6,
    name: "Purva Fountain Square",
    location: "Yelahanka",
    district: "Bengaluru North",
    ecoClubFormed: false,
    activities: 5,
    participants: 67,
    status: "pending"
  },
  {
    id: 7,
    name: "Purva Zen",
    location: "Kanakapura Road",
    district: "Bengaluru South",
    ecoClubFormed: true,
    activities: 27,
    participants: 356,
    status: "active"
  },
  {
    id: 8,
    name: "Purva Atmosphere",
    location: "Hosur Road",
    district: "Bengaluru East",
    ecoClubFormed: true,
    activities: 19,
    participants: 234,
    status: "active"
  }
]

// District-wise data
export const puravankaraDistricts: DistrictData[] = [
  {
    district: "Bengaluru East",
    projects: 4,
    activeClubs: 3,
    activities: 86,
    participants: 1063
  },
  {
    district: "Bengaluru South",
    projects: 3,
    activeClubs: 3,
    activities: 67,
    participants: 932
  },
  {
    district: "Bengaluru North",
    projects: 3,
    activeClubs: 1,
    activities: 39,
    participants: 521
  }
]

// Monthly progress data for charts
export const puravankaraMonthlyProgress: MonthlyProgress[] = [
  { month: "Jan", activities: 42, participation: 1245 },
  { month: "Feb", activities: 38, participation: 1120 },
  { month: "Mar", activities: 45, participation: 1350 },
  { month: "Apr", activities: 52, participation: 1560 },
  { month: "May", activities: 58, participation: 1780 },
  { month: "Jun", activities: 62, participation: 1920 },
  { month: "Jul", activities: 67, participation: 2140 },
  { month: "Aug", activities: 71, participation: 2350 },
  { month: "Sep", activities: 68, participation: 2280 },
  { month: "Oct", activities: 74, participation: 2560 },
  { month: "Nov", activities: 79, participation: 2780 },
  { month: "Dec", activities: 85, participation: 2980 }
]

// Get total statistics
export function getPuravankaraTotalStats(): Stats {
  const totalProjects = puravankaraProjects.length
  const activeClubs = puravankaraProjects.filter(p => p.ecoClubFormed).length
  const totalActivities = puravankaraProjects.reduce((sum, p) => sum + p.activities, 0)
  const totalParticipation = puravankaraProjects.reduce((sum, p) => sum + p.participants, 0)
  
  return {
    totalProjects,
    activeClubs,
    totalActivities,
    totalParticipation
  }
}

// Get recent activities
export function getRecentActivities() {
  return [
    {
      id: 1,
      title: "Tree Plantation Drive",
      project: "Purva Heights",
      date: "2026-03-28",
      participants: 45,
      status: "completed"
    },
    {
      id: 2,
      title: "Waste Segregation Workshop",
      project: "Purva Palm Tree",
      date: "2026-03-25",
      participants: 32,
      status: "completed"
    },
    {
      id: 3,
      title: "Water Conservation Seminar",
      project: "Purva Wilton Park",
      date: "2026-03-30",
      participants: 28,
      status: "ongoing"
    },
    {
      id: 4,
      title: "Solar Energy Awareness",
      project: "Purva Skywood",
      date: "2026-04-02",
      participants: 0,
      status: "upcoming"
    },
    {
      id: 5,
      title: "Cleanliness Drive",
      project: "Purva Zen",
      date: "2026-03-27",
      participants: 52,
      status: "completed"
    },
    {
      id: 6,
      title: "Composting Workshop",
      project: "Purva Atmosphere",
      date: "2026-04-05",
      participants: 0,
      status: "upcoming"
    }
  ]
}

// Get projects by district
export function getProjectsByDistrict(district: string): Project[] {
  return puravankaraProjects.filter(p => p.district === district)
}

// Get district summary
export function getDistrictSummary(): DistrictData[] {
  return puravankaraDistricts
}

// Get activity distribution data
export function getActivityDistribution() {
  return [
    { name: "Tree Plantation", value: 48, fill: "#2e7d32" },
    { name: "Waste Segregation", value: 35, fill: "#388e3c" },
    { name: "Water Conservation", value: 28, fill: "#43a047" },
    { name: "Cleanliness Drive", value: 25, fill: "#4caf50" },
    { name: "Awareness Programs", value: 42, fill: "#66bb6a" }
  ]
}
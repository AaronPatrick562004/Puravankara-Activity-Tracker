// "use client"


// import Header from "@/components/header"
// import Footer from "@/components/NewFooter"
// import Image from "next/image"
// import Link from "next/link"
// import { 
//   ArrowRight, 
//   Download, 
//   FileText, 
//   TrendingUp, 
//   Users, 
//   Building2, 
//   Leaf,
//   Activity,
//   Calendar,
//   Award,
//   BarChart3,
//   ClipboardCheck,
//   Shield,
//   TreePine,
//   Recycle,
//   Droplets,
//   Zap,
//   Sparkles
// } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// export default function HomePage() {
//   return (
//     <div className="min-h-screen bg-white">
//       <Header />
//       <main>
//         {/* Hero Section with Background Image - Mobile Optimized */}
//         <section className="relative min-h-screen md:min-h-[90vh] flex items-center">
//           {/* Background Image with fallback */}
//           <div className="absolute inset-0 z-0">
//             {/* Fallback gradient while image loads or if it fails */}
//             <div className="absolute inset-0 bg-gradient-to-br from-green-800 via-green-700 to-green-600" />
//             <Image
//               src="/hero-bg.jpg"
//               alt="Modern sustainable community with lush greenery"
//               fill
//               className="object-cover"
//               priority
//               sizes="100vw"
//               quality={90}
//             />
//             {/* Dark overlay for text readability */}
//             <div className="absolute inset-0 bg-black/50" />
//           </div>
          
//           {/* Content - Mobile responsive */}
//           <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-20 lg:py-28">
//             <div className="max-w-4xl">
//               {/* Logo and Title - Mobile optimized */}
//               <div className="mb-4 sm:mb-6">
//                 <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-1 sm:mb-2 break-words">
//                   PURAVANKARA
//                 </h1>
//                 <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-green-300 font-medium">
//                   Activity Tracker
//                 </p>
//               </div>
              
//               {/* Description - Mobile optimized */}
//               <p className="text-sm sm:text-base md:text-lg text-gray-100 max-w-2xl mb-6 sm:mb-8 leading-relaxed">
//                 A comprehensive digital platform to monitor, track, and celebrate sustainability initiatives 
//                 across all Puravankara residential communities.
//               </p>
              
//               {/* CTA Buttons - Using inline styles to ensure they work on Hostinger */}
//               <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-12">
//                 <Link
//                   href="/dashboard"
//                   style={{
//                     display: 'inline-flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     gap: '0.5rem',
//                     padding: '0.75rem 1.5rem',
//                     backgroundColor: '#15803d',
//                     color: 'white',
//                     fontWeight: 500,
//                     borderRadius: '9999px',
//                     textDecoration: 'none',
//                     transition: 'all 0.2s ease',
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.backgroundColor = '#166534'
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.backgroundColor = '#15803d'
//                   }}
//                 >
//                   Community Dashboard
//                   <ArrowRight style={{ height: '1rem', width: '1rem' }} />
//                 </Link>
//                 <Link
//                   href="/admin"
//                   style={{
//                     display: 'inline-flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     gap: '0.5rem',
//                     padding: '0.75rem 1.5rem',
//                     backgroundColor: 'white',
//                     border: '2px solid #15803d',
//                     color: '#15803d',
//                     fontWeight: 500,
//                     borderRadius: '9999px',
//                     textDecoration: 'none',
//                     transition: 'all 0.2s ease',
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.backgroundColor = '#f0fdf4'
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.backgroundColor = 'white'
//                   }}
//                 >
//                   Admin Monitor
//                   <ArrowRight style={{ height: '1rem', width: '1rem' }} />
//                 </Link>
//               </div>
              
//               {/* Stats - 2 columns on mobile, 4 on desktop */}
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
//                 <div className="text-center sm:text-left">
//                   <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">85+</div>
//                   <p className="text-xs sm:text-sm text-gray-200 mt-1">Communities Registered</p>
//                 </div>
//                 <div className="text-center sm:text-left">
//                   <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">68+</div>
//                   <p className="text-xs sm:text-sm text-gray-200 mt-1">Active Clubs</p>
//                 </div>
//                 <div className="text-center sm:text-left">
//                   <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">1,250+</div>
//                   <p className="text-xs sm:text-sm text-gray-200 mt-1">Activities This Year</p>
//                 </div>
//                 <div className="text-center sm:text-left">
//                   <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">198K+</div>
//                   <p className="text-xs sm:text-sm text-gray-200 mt-1">Residents Engaged</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Sustainability Framework Section */}
//         <section className="py-12 sm:py-16 lg:py-24">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6">
//             <div className="text-center mb-8 sm:mb-12">
//               <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
//                 Puravankara Sustainability Framework
//               </p>
//               <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
//                 Digital Tracking Framework for Communities
//               </h2>
//               <p className="mx-auto mt-4 max-w-2xl text-gray-600 text-sm sm:text-base">
//                 A unified digital system to track sustainability initiatives across all residential
//                 communities under Puravankara Group.
//               </p>
//             </div>

//             {/* Program Objectives - Responsive grid */}
//             <div className="mt-12 sm:mt-16">
//               <h3 className="text-center text-lg sm:text-xl font-bold text-gray-900 mb-6 sm:mb-8">
//                 Program Objectives
//               </h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
//                 {[
//                   "Develop environmental awareness among residents",
//                   "Promote sustainable habits and responsible behaviour",
//                   "Encourage participation in conservation activities",
//                   "Connect residents with nature and local environment",
//                   "Support Puravankara's sustainability goals",
//                 ].map((objective, index) => (
//                   <div
//                     key={index}
//                     className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-gray-100"
//                   >
//                     <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-green-100 text-green-700 font-bold mx-auto mb-2 sm:mb-3 text-sm sm:text-base">
//                       {index + 1}
//                     </div>
//                     <p className="text-xs sm:text-sm text-gray-700">{objective}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Recommended Activities */}
//             <div className="mt-16 sm:mt-20">
//               <h3 className="text-center text-lg sm:text-xl font-bold text-gray-900 mb-6 sm:mb-8">
//                 Recommended Activities to Track
//               </h3>
//               <p className="text-center text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">
//                 Each residential community is encouraged to conduct at least one activity per month
//               </p>
//               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
//                 {[
//                   { icon: TreePine, label: "Tree Planting & Nurturing" },
//                   { icon: Recycle, label: "Waste Segregation & Recycling" },
//                   { icon: Droplets, label: "Water Conservation" },
//                   { icon: Zap, label: "Energy Saving Practices" },
//                   { icon: Sparkles, label: "Cleanliness Drives" },
//                 ].map((activity, idx) => (
//                   <div
//                     key={idx}
//                     className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-sm hover:shadow-md transition-all hover:-translate-y-1 border border-gray-100"
//                   >
//                     <activity.icon className="h-8 w-8 sm:h-10 sm:w-10 text-green-600 mx-auto mb-2 sm:mb-3" />
//                     <span className="text-xs sm:text-sm font-medium text-gray-700">{activity.label}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Tracking System Section */}
//         <section className="py-12 sm:py-16 lg:py-24 bg-gray-50">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6">
//             <h3 className="text-center text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-12">
//               Proposed Tracking System
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//               {[
//                 {
//                   icon: ClipboardCheck,
//                   title: "Digital Activity Logging",
//                   description: "Residential societies log each activity with date, description, resident participation count, and photo evidence directly on the platform."
//                 },
//                 {
//                   icon: Shield,
//                   title: "Hierarchical Monitoring",
//                   description: "Community Managers, Zonal Heads, and Regional Directors each have tailored dashboards for their jurisdiction level."
//                 },
//                 {
//                   icon: Award,
//                   title: "Recognition & Ranking",
//                   description: "Automatic scoring and ranking of communities based on activity frequency, resident participation, and diversity of activities conducted."
//                 },
//                 {
//                   icon: BarChart3,
//                   title: "Real-Time Analytics",
//                   description: "Zonal and regional managers can view real-time dashboards showing activity completion rates, participation trends, and community-level comparisons."
//                 }
//               ].map((feature, idx) => (
//                 <Card key={idx} className="border-none shadow-lg hover:shadow-xl transition-shadow">
//                   <CardHeader className="pb-2 sm:pb-3">
//                     <div className="flex items-center gap-3">
//                       <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-green-100">
//                         <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-green-700" />
//                       </div>
//                       <CardTitle className="text-base sm:text-lg font-semibold">{feature.title}</CardTitle>
//                     </div>
//                   </CardHeader>
//                   <CardContent>
//                     <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Implementation Plan */}
//         <section className="py-12 sm:py-16 lg:py-24">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6">
//             <h3 className="text-center text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-12">
//               Implementation Plan
//             </h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
//               {[
//                 {
//                   phase: "Phase 1",
//                   title: "Project Registration & Activity Framework",
//                   items: [
//                     "All residential societies register on the platform with unique ID",
//                     "Appoint activity coordinator (locally managed representative)",
//                     "Register resident volunteers",
//                     "Complete program formation checklist"
//                   ]
//                 },
//                 {
//                   phase: "Phase 2",
//                   title: "Activity Logging & Documentation",
//                   items: [
//                     "Monthly activity submission with photos/reports",
//                     "Register participation tracking",
//                     "Activity categorization as per guidelines",
//                     "Notify board display documentation"
//                   ]
//                 },
//                 {
//                   phase: "Phase 3",
//                   title: "Monitoring & Reporting",
//                   items: [
//                     "Zonal-level manager dashboards for monitoring",
//                     "Regional-level aggregated reports",
//                     "Community-level analytics and trends",
//                     "Periodic performance assessment"
//                   ]
//                 },
//                 {
//                   phase: "Phase 4",
//                   title: "Recognition & Scaling",
//                   items: [
//                     "Best performing community identification",
//                     "Awards and recognition at regional/corporate level",
//                     "Community involvement metrics",
//                     "Annual impact assessment report"
//                   ]
//                 }
//               ].map((phase, idx) => (
//                 <div key={idx} className="relative">
//                   <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border-t-4 border-green-600 h-full">
//                     <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-green-600 text-white font-bold mb-3 sm:mb-4 text-sm sm:text-base">
//                       {idx + 1}
//                     </div>
//                     <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{phase.phase}</h4>
//                     <p className="text-xs sm:text-sm font-medium text-green-700 mb-2 sm:mb-3">{phase.title}</p>
//                     <ul className="space-y-1 sm:space-y-2">
//                       {phase.items.map((item, i) => (
//                         <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
//                           <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
//                           {item}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Join Movement Section */}
//         <section className="relative overflow-hidden bg-gradient-to-r from-green-700 to-green-800 py-12 sm:py-16 lg:py-20">
//           <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:60px_60px]" />
//           <div className="relative mx-auto max-w-7xl px-4 sm:px-6 text-center">
//             <Users className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-white mb-3 sm:mb-4" />
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
//               Join the Puravankara Activity Tracker Movement
//             </h2>
//             <p className="mx-auto max-w-2xl text-green-100 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">
//               Be part of a growing community of environmentally conscious residents making a difference
//               in their neighborhoods. Together, we can create sustainable communities for future generations.
//             </p>
//             <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
//               <Button size="lg" className="bg-white text-green-700 hover:bg-gray-100 w-full sm:w-auto" asChild>
//                 <Link href="/dashboard">
//                   View Activity Dashboard
//                 </Link>
//               </Button>
//               <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto" asChild>
//                 <a href="/downloads/guide.pdf" download>
//                   Download Implementation Guide
//                 </a>
//               </Button>
//             </div>
//           </div>
//         </section>

//         {/* Platform Preview Section */}
//         <section className="py-12 sm:py-16 lg:py-24 bg-gray-50">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6">
//             <div className="text-center mb-8 sm:mb-12">
//               <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
//                 Built for Every Stakeholder
//               </h2>
//               <p className="mx-auto mt-4 max-w-2xl text-gray-600 text-sm sm:text-base">
//                 From project coordinators logging activities to corporate leadership analyzing trends,
//                 the platform serves every level of the residential community.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
//               {[
//                 {
//                   title: "Project Coordinators",
//                   desc: "Log activities, upload photos, manage resident volunteers, and track monthly compliance.",
//                   icon: ClipboardCheck
//                 },
//                 {
//                   title: "Zonal & Regional Managers",
//                   desc: "Monitor program implementation, view regional analytics, and identify underperforming communities.",
//                   icon: TrendingUp
//                 },
//                 {
//                   title: "Corporate Leadership",
//                   desc: "Access cross-community analytics, generate reports, and recognize best-performing communities.",
//                   icon: BarChart3
//                 }
//               ].map((role, idx) => (
//                 <Card key={idx} className="border-none shadow-lg hover:shadow-xl transition-shadow">
//                   <CardContent className="p-4 sm:p-6 text-center">
//                     <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-green-100 mx-auto mb-3 sm:mb-4">
//                       <role.icon className="h-6 w-6 sm:h-7 sm:w-7 text-green-700" />
//                     </div>
//                     <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{role.title}</h3>
//                     <p className="text-xs sm:text-sm text-gray-600">{role.desc}</p>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Final CTA */}
//         <section className="py-12 sm:py-16 lg:py-20">
//           <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
//               Ready to Transform Your Community?
//             </h2>
//             <p className="mx-auto max-w-2xl text-gray-600 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">
//               Join Puravankara's initiative to create sustainable, eco-friendly residential communities.
//               Track activities, engage residents, and make a real impact on the environment.
//             </p>
//             <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
//               <Button size="lg" className="bg-green-700 hover:bg-green-800 w-full sm:w-auto" asChild>
//                 <Link href="/dashboard">
//                   View Activity Dashboard
//                 </Link>
//               </Button>
//               <Button size="lg" variant="outline" className="border-green-700 text-green-700 hover:bg-green-50 w-full sm:w-auto" asChild>
//                 <a href="/downloads/guide.pdf" download>
//                   Download Tracking Guide
//                 </a>
//               </Button>
//             </div>
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   )
// }



"use client"

import Header from "@/components/header"
import Footer from "@/components/NewFooter"
import Image from "next/image"
import Link from "next/link"
import { 
  ArrowRight, 
  Download, 
  FileText, 
  TrendingUp, 
  Users, 
  Building2, 
  Leaf,
  Activity,
  Calendar,
  Award,
  BarChart3,
  ClipboardCheck,
  Shield,
  TreePine,
  Recycle,
  Droplets,
  Zap,
  Sparkles
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  // Button styles
  const primaryButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#15803d',
    color: 'white',
    fontWeight: 500,
    borderRadius: '9999px',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
  }

  const outlineButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: 'white',
    border: '2px solid #15803d',
    color: '#15803d',
    fontWeight: 500,
    borderRadius: '9999px',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
  }

  const whiteButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: 'white',
    color: '#15803d',
    fontWeight: 500,
    borderRadius: '9999px',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
  }

  const transparentButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: 'transparent',
    border: '2px solid white',
    color: 'white',
    fontWeight: 500,
    borderRadius: '9999px',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero Section with Background Image */}
        <section className="relative min-h-screen md:min-h-[90vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-green-800 via-green-700 to-green-600" />
            <Image
              src="/hero-bg.jpg"
              alt="Modern sustainable community"
              fill
              className="object-cover"
              priority
              sizes="100vw"
              quality={90}
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          
          <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-20 lg:py-28">
            <div className="max-w-4xl">
              <div className="mb-4 sm:mb-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-1 sm:mb-2 break-words">
                  PURAVANKARA
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-green-300 font-medium">
                  Activity Tracker
                </p>
              </div>
              
              <p className="text-sm sm:text-base md:text-lg text-gray-100 max-w-2xl mb-6 sm:mb-8 leading-relaxed">
                A comprehensive digital platform to monitor, track, and celebrate sustainability initiatives 
                across all Puravankara residential communities.
              </p>
              
              {/* Hero Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-12">
                <Link href="/dashboard" style={primaryButtonStyle}>
                  Community Dashboard
                  <ArrowRight style={{ height: '1rem', width: '1rem' }} />
                </Link>
                <Link href="/admin" style={outlineButtonStyle}>
                  Admin Monitor
                  <ArrowRight style={{ height: '1rem', width: '1rem' }} />
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                <div className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">85+</div>
                  <p className="text-xs sm:text-sm text-gray-200 mt-1">Communities Registered</p>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">68+</div>
                  <p className="text-xs sm:text-sm text-gray-200 mt-1">Active Clubs</p>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">1,250+</div>
                  <p className="text-xs sm:text-sm text-gray-200 mt-1">Activities This Year</p>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">198K+</div>
                  <p className="text-xs sm:text-sm text-gray-200 mt-1">Residents Engaged</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sustainability Framework Section */}
        <section className="py-12 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-12">
              <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
                Puravankara Sustainability Framework
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Digital Tracking Framework for Communities
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-gray-600 text-sm sm:text-base">
                A unified digital system to track sustainability initiatives across all residential
                communities under Puravankara Group.
              </p>
            </div>

            {/* Program Objectives */}
            <div className="mt-12 sm:mt-16">
              <h3 className="text-center text-lg sm:text-xl font-bold text-gray-900 mb-6 sm:mb-8">
                Program Objectives
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  "Develop environmental awareness among residents",
                  "Promote sustainable habits and responsible behaviour",
                  "Encourage participation in conservation activities",
                  "Connect residents with nature and local environment",
                  "Support Puravankara's sustainability goals",
                ].map((objective, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-green-100 text-green-700 font-bold mx-auto mb-2 sm:mb-3 text-sm sm:text-base">
                      {index + 1}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700">{objective}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Activities */}
            <div className="mt-16 sm:mt-20">
              <h3 className="text-center text-lg sm:text-xl font-bold text-gray-900 mb-6 sm:mb-8">
                Recommended Activities to Track
              </h3>
              <p className="text-center text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">
                Each residential community is encouraged to conduct at least one activity per month
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
                {[
                  { icon: TreePine, label: "Tree Planting & Nurturing" },
                  { icon: Recycle, label: "Waste Segregation & Recycling" },
                  { icon: Droplets, label: "Water Conservation" },
                  { icon: Zap, label: "Energy Saving Practices" },
                  { icon: Sparkles, label: "Cleanliness Drives" },
                ].map((activity, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-4 sm:p-6 text-center shadow-sm hover:shadow-md transition-all hover:-translate-y-1 border border-gray-100">
                    <activity.icon className="h-8 w-8 sm:h-10 sm:w-10 text-green-600 mx-auto mb-2 sm:mb-3" />
                    <span className="text-xs sm:text-sm font-medium text-gray-700">{activity.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tracking System Section */}
        <section className="py-12 sm:py-16 lg:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h3 className="text-center text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-12">
              Proposed Tracking System
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {[
                { icon: ClipboardCheck, title: "Digital Activity Logging", description: "Residential societies log each activity with date, description, resident participation count, and photo evidence directly on the platform." },
                { icon: Shield, title: "Hierarchical Monitoring", description: "Community Managers, Zonal Heads, and Regional Directors each have tailored dashboards for their jurisdiction level." },
                { icon: Award, title: "Recognition & Ranking", description: "Automatic scoring and ranking of communities based on activity frequency, resident participation, and diversity of activities conducted." },
                { icon: BarChart3, title: "Real-Time Analytics", description: "Zonal and regional managers can view real-time dashboards showing activity completion rates, participation trends, and community-level comparisons." }
              ].map((feature, idx) => (
                <Card key={idx} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="pb-2 sm:pb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-green-100">
                        <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-green-700" />
                      </div>
                      <CardTitle className="text-base sm:text-lg font-semibold">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Plan */}
        <section className="py-12 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h3 className="text-center text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-12">
              Implementation Plan
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { phase: "Phase 1", title: "Project Registration & Activity Framework", items: ["All residential societies register on the platform with unique ID", "Appoint activity coordinator (locally managed representative)", "Register resident volunteers", "Complete program formation checklist"] },
                { phase: "Phase 2", title: "Activity Logging & Documentation", items: ["Monthly activity submission with photos/reports", "Register participation tracking", "Activity categorization as per guidelines", "Notify board display documentation"] },
                { phase: "Phase 3", title: "Monitoring & Reporting", items: ["Zonal-level manager dashboards for monitoring", "Regional-level aggregated reports", "Community-level analytics and trends", "Periodic performance assessment"] },
                { phase: "Phase 4", title: "Recognition & Scaling", items: ["Best performing community identification", "Awards and recognition at regional/corporate level", "Community involvement metrics", "Annual impact assessment report"] }
              ].map((phase, idx) => (
                <div key={idx} className="relative">
                  <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border-t-4 border-green-600 h-full">
                    <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-green-600 text-white font-bold mb-3 sm:mb-4 text-sm sm:text-base">
                      {idx + 1}
                    </div>
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{phase.phase}</h4>
                    <p className="text-xs sm:text-sm font-medium text-green-700 mb-2 sm:mb-3">{phase.title}</p>
                    <ul className="space-y-1 sm:space-y-2">
                      {phase.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Join Movement Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-green-700 to-green-800 py-12 sm:py-16 lg:py-20">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:60px_60px]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 text-center">
            <Users className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-white mb-3 sm:mb-4" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
              Join the Puravankara Activity Tracker Movement
            </h2>
            <p className="mx-auto max-w-2xl text-green-100 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">
              Be part of a growing community of environmentally conscious residents making a difference
              in their neighborhoods. Together, we can create sustainable communities for future generations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link href="/dashboard" style={whiteButtonStyle}>
                View Activity Dashboard
              </Link>
              <a href="/downloads/guide.pdf" download style={transparentButtonStyle}>
                Download Implementation Guide
              </a>
            </div>
          </div>
        </section>

        {/* Platform Preview Section */}
        <section className="py-12 sm:py-16 lg:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Built for Every Stakeholder
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-gray-600 text-sm sm:text-base">
                From project coordinators logging activities to corporate leadership analyzing trends,
                the platform serves every level of the residential community.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                { title: "Project Coordinators", desc: "Log activities, upload photos, manage resident volunteers, and track monthly compliance.", icon: ClipboardCheck },
                { title: "Zonal & Regional Managers", desc: "Monitor program implementation, view regional analytics, and identify underperforming communities.", icon: TrendingUp },
                { title: "Corporate Leadership", desc: "Access cross-community analytics, generate reports, and recognize best-performing communities.", icon: BarChart3 }
              ].map((role, idx) => (
                <Card key={idx} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-green-100 mx-auto mb-3 sm:mb-4">
                      <role.icon className="h-6 w-6 sm:h-7 sm:w-7 text-green-700" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{role.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600">{role.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Ready to Transform Your Community?
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">
              Join Puravankara's initiative to create sustainable, eco-friendly residential communities.
              Track activities, engage residents, and make a real impact on the environment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link href="/dashboard" style={primaryButtonStyle}>
                View Activity Dashboard
              </Link>
              <Link href="/downloads/guide.pdf" style={outlineButtonStyle}>
                Download Tracking Guide
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { 
  Menu, 
  X, 
  Leaf, 
  Home, 
  Users, 
  Calendar, 
  Star, 
  ChevronRight,
  Award,
  TreePine,
  Droplets,
  Recycle,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  ArrowRight,
  CheckCircle2,
  TrendingUp
} from "lucide-react"

export default function PuravankaraWebsite() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  const stats = {
    projects: 98,
    activeClubs: 87,
    activities: 62,
    residents: 18750
  }

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      {/* Header - Different design */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link href="/puravankara" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent">
                Puravankara
              </h1>
              <p className="text-[10px] text-gray-500">Eco-Club Initiative</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/puravankara" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition">Home</Link>
            <Link href="/puravankara/eco-club" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition">Eco-Club</Link>
            <Link href="/puravankara/projects" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition">Projects</Link>
            <Link href="/puravankara/impact" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition">Impact</Link>
          </nav>

          <div className="hidden md:block">
            <Link href="/puravankara/join" className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-medium rounded-full hover:shadow-lg transition-shadow">
              Join Eco-Club
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button className="p-2 rounded-lg hover:bg-gray-100 md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white border-t border-gray-100 shadow-xl md:hidden">
            <div className="p-4 space-y-2">
              <Link href="/puravankara" className="block px-4 py-3 text-gray-700 hover:bg-amber-50 rounded-lg" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link href="/puravankara/eco-club" className="block px-4 py-3 text-gray-700 hover:bg-amber-50 rounded-lg" onClick={() => setMenuOpen(false)}>Eco-Club</Link>
              <Link href="/puravankara/projects" className="block px-4 py-3 text-gray-700 hover:bg-amber-50 rounded-lg" onClick={() => setMenuOpen(false)}>Projects</Link>
              <Link href="/puravankara/impact" className="block px-4 py-3 text-gray-700 hover:bg-amber-50 rounded-lg" onClick={() => setMenuOpen(false)}>Impact</Link>
              <Link href="/puravankara/join" className="block px-4 py-3 mt-2 text-center bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg" onClick={() => setMenuOpen(false)}>Join Eco-Club</Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section - Different design with cards */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50" />
          <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24 lg:py-32">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 mb-6">
                <Sparkles className="h-4 w-4 text-amber-600" />
                <span className="text-sm font-medium text-amber-700">Since 1975 | Building a Greener Tomorrow</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Puravankara <span className="text-amber-600">Eco-Club</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Empowering communities to create sustainable, eco-friendly residential spaces across India.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/puravankara/join" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium rounded-full hover:shadow-lg transition-all">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/puravankara/impact" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-amber-200 text-amber-700 font-medium rounded-full hover:bg-amber-50 transition-all">
                  See Impact
                </Link>
              </div>
            </div>

            {/* Stats Cards - Different style */}
            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-amber-100">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Home className="h-6 w-6 text-amber-600" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900">{stats.projects}</div>
                <div className="text-sm text-gray-500">Projects Registered</div>
              </div>
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-amber-100">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Leaf className="h-6 w-6 text-amber-600" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900">{stats.activeClubs}</div>
                <div className="text-sm text-gray-500">Active Eco-Clubs</div>
              </div>
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-amber-100">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="h-6 w-6 text-amber-600" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900">{stats.activities}</div>
                <div className="text-sm text-gray-500">Activities This Month</div>
              </div>
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-amber-100">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-amber-600" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900">{stats.residents.toLocaleString()}</div>
                <div className="text-sm text-gray-500">Residents Engaged</div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section - Unique design with cards */}
        <section className="py-16 md:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 mb-4">
                <Award className="h-4 w-4 text-amber-600" />
                <span className="text-sm font-medium text-amber-700">Our Legacy</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Perfecting the Art of Development</h2>
              <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Since 1975, we've been transforming cityscapes with quality that endures.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-amber-600">50+</div>
                <p className="text-gray-600 mt-1">Years of Excellence</p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-amber-600">100+</div>
                <p className="text-gray-600 mt-1">Projects Completed</p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-amber-600">50K+</div>
                <p className="text-gray-600 mt-1">Happy Families</p>
              </div>
            </div>
          </div>
        </section>

        {/* Eco-Club Features - Different layout */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-amber-50">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Sustainable Living, Built for the Future</h2>
              <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Eco-conscious design meets luxurious living across all our communities.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: TreePine, title: "Tree Plantation", desc: "Nurturing green spaces", color: "from-green-500 to-emerald-500" },
                { icon: Droplets, title: "Water Conservation", desc: "Smart water management", color: "from-blue-500 to-cyan-500" },
                { icon: Recycle, title: "Waste Management", desc: "Zero waste communities", color: "from-emerald-500 to-green-500" },
                { icon: Sparkles, title: "Clean Energy", desc: "Solar powered living", color: "from-yellow-500 to-amber-500" }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all group">
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Hear from Our Homeowners</h2>
              <p className="mt-4 text-gray-600">What our community says about living sustainably with Puravankara</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Ramesh K.", location: "Purva Heights", quote: "Puravankara's commitment to sustainability is remarkable. Our Eco-Club has transformed waste management in our community." },
                { name: "Priya S.", location: "Purva Palm Tree", quote: "The rainwater harvesting system has made a huge difference. We're now water self-sufficient!" },
                { name: "Anand M.", location: "Purva Wilton Park", quote: "Solar panels and green spaces - Puravankara truly understands sustainable luxury." }
              ].map((testimonial, i) => (
                <div key={i} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                  <div className="mt-4 pt-4 border-t border-amber-200">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-amber-600 to-orange-600">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to Make a Difference?</h2>
            <p className="mt-4 text-amber-100 max-w-2xl mx-auto">Join the Puravankara Eco-Club movement and be part of a sustainable future.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/puravankara/join" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-amber-600 font-medium rounded-full hover:shadow-lg transition-all">
                Join Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/puravankara/contact" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white text-white font-medium rounded-full hover:bg-white/10 transition-all">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Different design */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-6 w-6 text-amber-500" />
                <span className="text-xl font-bold">Puravankara</span>
              </div>
              <p className="text-gray-400 text-sm">#1309, Uppoor Road, Bengaluru - 560 042</p>
              <div className="mt-4 space-y-2 text-sm text-gray-400">
                <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> sales@puravankara.com</div>
                <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> 0800 445 5555</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/puravankara/eco-club" className="hover:text-amber-500">Eco-Club</Link></li>
                <li><Link href="/puravankara/projects" className="hover:text-amber-500">Projects</Link></li>
                <li><Link href="/puravankara/impact" className="hover:text-amber-500">Impact</Link></li>
                <li><Link href="/puravankara/contact" className="hover:text-amber-500">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Sustainability Report</li>
                <li>Activity Guidelines</li>
                <li>Eco-Club Handbook</li>
                <li>FAQ</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-3">
                <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-amber-600 transition"><Facebook className="h-4 w-4" /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-amber-600 transition"><Instagram className="h-4 w-4" /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-amber-600 transition"><Linkedin className="h-4 w-4" /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-amber-600 transition"><Youtube className="h-4 w-4" /></a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Puravankara Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, LogIn, UserCheck } from "lucide-react"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [imageError, setImageError] = useState(false)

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

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo with Activity Tracker text below */}
        <Link href="/" className="flex flex-col items-start">
          {!imageError ? (
            <>
              <div className="relative h-6 w-auto">
                <Image
                  src="/images/Puravankara.png"
                  alt="Puravankara Logo"
                  width={75}
                  height={24}
                  className="h-6 w-auto object-contain"
                  priority
                  onError={() => setImageError(true)}
                />
              </div>
              <span className="text-[8px] text-gray-500 mt-0.5">Activity Tracker</span>
            </>
          ) : (
            // Fallback text logo if image fails to load
            <>
              <span className="text-sm font-bold tracking-tight bg-gradient-to-r from-green-700 to-green-800 bg-clip-text text-transparent">
                Puravankara
              </span>
              <span className="text-[8px] text-gray-500 -mt-0.5">Activity Tracker</span>
            </>
          )}
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-green-700 transition">
            Home
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-gray-700 hover:text-green-700 transition">
            Dashboard
          </Link>
          <Link href="/admin" className="text-sm font-medium text-gray-700 hover:text-green-700 transition">
            Admin
          </Link>
          <Link href="/reports" className="text-sm font-medium text-gray-700 hover:text-green-700 transition">
            Reports
          </Link>
          <div className="h-6 w-px bg-gray-300" />
          <Link 
            href="/project-login" 
            className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-green-700 transition"
          >
            <LogIn className="h-4 w-4" />
            Project Login
          </Link>
          <Link 
            href="/officer-login" 
            className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-green-700 transition"
          >
            <UserCheck className="h-4 w-4" />
            Officer Login
          </Link>
        </nav>

        <button 
          className="p-2 rounded-lg hover:bg-gray-100 md:hidden min-h-[44px] min-w-[44px]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white border-t border-gray-100 shadow-xl md:hidden">
          <div className="p-4 space-y-2">
            <Link 
              href="/" 
              className="block px-4 py-3 text-gray-700 hover:bg-green-50 rounded-lg"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/dashboard" 
              className="block px-4 py-3 text-gray-700 hover:bg-green-50 rounded-lg"
              onClick={() => setMenuOpen(false)}
            >
              Dashboard
            </Link>
            <Link 
              href="/admin" 
              className="block px-4 py-3 text-gray-700 hover:bg-green-50 rounded-lg"
              onClick={() => setMenuOpen(false)}
            >
              Admin
            </Link>
            <Link 
              href="/reports" 
              className="block px-4 py-3 text-gray-700 hover:bg-green-50 rounded-lg"
              onClick={() => setMenuOpen(false)}
            >
              Reports
            </Link>
            <div className="border-t border-gray-100 my-2" />
            <Link 
              href="/project-login" 
              className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-green-50 rounded-lg"
              onClick={() => setMenuOpen(false)}
            >
              <LogIn className="h-4 w-4" />
              Project Login
            </Link>
            <Link 
              href="/officer-login" 
              className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-green-50 rounded-lg"
              onClick={() => setMenuOpen(false)}
            >
              <UserCheck className="h-4 w-4" />
              Officer Login
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
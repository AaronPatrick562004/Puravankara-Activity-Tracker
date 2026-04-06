"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  const [imageError, setImageError] = useState(false)

  return (
    <footer className="bg-gradient-to-b from-green-800 to-green-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          
          {/* Column 1: Logo & Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex flex-col items-start">
              {!imageError ? (
                <>
                  <div className="relative h-7 w-auto">
                    <Image
                      src="/images/Puravankara.png"
                      alt="Puravankara Logo"
                      width={90}
                      height={28}
                      className="h-7 w-auto object-contain brightness-0 invert"
                      priority
                      onError={() => setImageError(true)}
                    />
                  </div>
                  <span className="text-[10px] text-green-200 mt-0.5">Activity Tracker</span>
                </>
              ) : (
                <>
                  <span className="text-base font-bold tracking-tight text-white">
                    Puravankara
                  </span>
                  <span className="text-[10px] text-green-200 -mt-0.5">Activity Tracker</span>
                </>
              )}
            </Link>
            
            <p className="text-green-100 text-sm leading-relaxed">
              A trusted company in the domain of real estate, technology & entertainment
            </p>
            
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-green-300 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-green-100 leading-relaxed">
                  Parekh Residency, Near Axis Bank, BLDEA Road, Vijayapura, Karnataka 586101
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-green-300 flex-shrink-0" />
                <a href="mailto:info@vggroup.com" className="text-sm text-green-100 hover:text-white transition">
                  info@vggroup.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-green-300 flex-shrink-0" />
                <a href="tel:06364002984" className="text-sm text-green-100 hover:text-white transition">
                  063640 02984
                </a>
              </div>
            </div>
          </div>
          
          {/* Column 2: Quick Links - Same as header navigation */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 border-l-4 border-green-400 pl-3">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-green-100 hover:text-white transition flex items-center gap-2">
                  <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-sm text-green-100 hover:text-white transition flex items-center gap-2">
                  <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-sm text-green-100 hover:text-white transition flex items-center gap-2">
                  <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                  Admin
                </Link>
              </li>
              <li>
                <Link href="/reports" className="text-sm text-green-100 hover:text-white transition flex items-center gap-2">
                  <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                  Reports
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Column 3: Login Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 border-l-4 border-green-400 pl-3">Access</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/project-login" className="text-sm text-green-100 hover:text-white transition flex items-center gap-2">
                  <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                  Project Login
                </Link>
              </li>
              <li>
                <Link href="/officer-login" className="text-sm text-green-100 hover:text-white transition flex items-center gap-2">
                  <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                  Officer Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-green-700">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap justify-center gap-4 text-xs text-green-200">
              <Link href="#" className="hover:text-white transition">Privacy Policy</Link>
              <span className="text-green-700">|</span>
              <Link href="#" className="hover:text-white transition">Terms & Conditions</Link>
              <span className="text-green-700">|</span>
              <span className="text-green-300">Designed & Developed by Botree</span>
            </div>
            <p className="text-xs text-green-300">
              © {new Date().getFullYear()} Puravankara. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Building2, LogIn, Shield, Home, ArrowRight } from "lucide-react"
import Link from "next/link"

interface LoginContentProps {
  type?: string
}

export default function LoginContent({ type }: LoginContentProps) {
  const router = useRouter()
  const [accountType, setAccountType] = useState<"resident" | "officer">(
    type === "officer" ? "officer" : "resident"
  )
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Login:", { accountType, email, password })
    
    if (accountType === "resident") {
      router.push("/dashboard")
    } else {
      router.push("/admin")
    }
  }

  const handleDemoLogin = (type: "resident" | "officer") => {
    if (type === "resident") {
      setAccountType("resident")
      setEmail("resident@puravankara.com")
      setPassword("demo123")
      setTimeout(() => {
        router.push("/dashboard")
      }, 500)
    } else {
      setAccountType("officer")
      setEmail("officer@puravankara.com")
      setPassword("demo123")
      setTimeout(() => {
        router.push("/admin")
      }, 500)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <Header />
      <main className="flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green-700 to-green-800">
              {accountType === "resident" ? (
                <Building2 className="h-8 w-8 text-white" />
              ) : (
                <Shield className="h-8 w-8 text-white" />
              )}
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                Puravankara Activity Tracker
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">
                Sign in to access your dashboard
              </p>
            </div>
          </CardHeader>
          
          <CardContent>
            {/* Account Type Toggle */}
            <div className="mb-6">
              <Label className="text-sm font-medium text-gray-700 mb-2 block">
                Account Type
              </Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAccountType("resident")}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                    accountType === "resident"
                      ? "border-green-600 bg-green-50 text-green-700"
                      : "border-gray-200 bg-white text-gray-600 hover:border-green-300"
                  }`}
                >
                  <Home className="h-4 w-4" />
                  <span className="font-medium">Project</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType("officer")}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                    accountType === "officer"
                      ? "border-green-600 bg-green-50 text-green-700"
                      : "border-gray-200 bg-white text-gray-600 hover:border-green-300"
                  }`}
                >
                  <Shield className="h-4 w-4" />
                  <span className="font-medium">Officer</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email Address
                </Label>
                <div className="mt-1 relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder={accountType === "resident" ? "project@purva.com" : "officer@puravankara.com"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10"
                  />
                  <LogIn className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </div>

              <div>
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <div className="mt-1 relative">
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10"
                  />
                  <LogIn className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 text-white py-2 rounded-lg transition-all"
              >
                Sign In as {accountType === "resident" ? "Project" : "Officer"}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </form>

            {/* Demo Credentials Notice */}
            <div className="mt-6 p-3 bg-gray-50 rounded-lg border border-gray-100">
              <p className="text-xs text-gray-500 text-center">
                Demo Credentials:
              </p>
              <p className="text-xs text-gray-400 text-center mt-1">
                Any email & password works for testing
              </p>
            </div>

            {/* Quick Access Buttons */}
            <div className="mt-6 space-y-3">
              <p className="text-xs text-gray-500 text-center">Quick Access (Skip Login)</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleDemoLogin("resident")}
                  className="px-4 py-2 text-sm font-medium text-green-700 bg-green-50 rounded-lg hover:bg-green-100 transition-all border border-green-200"
                >
                  Project Demo
                </button>
                <button
                  onClick={() => handleDemoLogin("officer")}
                  className="px-4 py-2 text-sm font-medium text-green-700 bg-green-50 rounded-lg hover:bg-green-100 transition-all border border-green-200"
                >
                  Officer Demo
                </button>
              </div>
            </div>

            {/* Help Link */}
            <div className="mt-6 text-center">
              <Link href="/contact" className="text-xs text-green-700 hover:underline">
                Need help? Contact support
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
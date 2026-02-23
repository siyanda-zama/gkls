"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Building, Mail, Lock, UserPlus } from "lucide-react"

interface AuthFormProps {
  onAuthSuccess: (user: any) => void
}

export function AuthForm({ onAuthSuccess }: AuthFormProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)
    const userData = {
      name: formData.get("name") || "Demo User",
      email: formData.get("email") || "demo@gkls2025.com",
      company: formData.get("company") || "Tech Innovations Ltd",
      role: formData.get("role") || "Senior Engineer",
      id: Math.random().toString(36).substr(2, 9),
    }

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      onAuthSuccess(userData)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
        <p className="text-muted-foreground">Sign in to access GKLS 2025</p>
      </div>

      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-12 p-1 bg-muted/50 rounded-2xl mb-6">
          <TabsTrigger value="login" className="rounded-xl font-semibold">Sign In</TabsTrigger>
          <TabsTrigger value="register" className="rounded-xl font-semibold">Register</TabsTrigger>
        </TabsList>

        <TabsContent value="login" className="mt-0">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold">Email</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@company.com"
                  className="mobile-input pl-12 h-14"
                  defaultValue="demo@gkls2025.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold">Password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  className="mobile-input pl-12 h-14"
                  defaultValue="demo123"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="w-full mobile-button h-14 text-base font-semibold bg-gradient-to-r from-primary to-secondary hover:opacity-90"
              disabled={isLoading}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="register" className="mt-0">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reg-name" className="text-sm font-semibold">Full Name</Label>
              <div className="relative">
                <User className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="reg-name"
                  name="name"
                  placeholder="John Doe"
                  className="mobile-input pl-12 h-14"
                  defaultValue="Demo User"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-email" className="text-sm font-semibold">Email</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="reg-email"
                  name="email"
                  type="email"
                  placeholder="your.email@company.com"
                  className="mobile-input pl-12 h-14"
                  defaultValue="demo@gkls2025.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="company" className="text-sm font-semibold">Company/Institution</Label>
              <div className="relative">
                <Building className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="company"
                  name="company"
                  placeholder="Your Organization"
                  className="mobile-input pl-12 h-14"
                  defaultValue="Tech Innovations Ltd"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-password" className="text-sm font-semibold">Password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="reg-password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  className="mobile-input pl-12 h-14"
                  defaultValue="demo123"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="w-full mobile-button h-14 text-base font-semibold bg-gradient-to-r from-primary to-secondary hover:opacity-90"
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Register for GKLS 2025"}
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  )
}

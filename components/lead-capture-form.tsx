"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, X, Mail, Building, Phone, User, Briefcase, MessageSquare } from "lucide-react"
import { toast } from "sonner"

interface LeadCaptureFormProps {
  isOpen: boolean
  onClose: () => void
  sponsorName: string
  contentType: string
  engagementTime: number
  onSubmit?: (leadData: LeadData) => void
}

export interface LeadData {
  fullName: string
  email: string
  company: string
  phone: string
  jobTitle: string
  interests: string
  sponsorName: string
  contentType: string
  engagementTime: number
  capturedAt: string
  leadQuality: "hot" | "warm" | "cool"
}

export function LeadCaptureForm({
  isOpen,
  onClose,
  sponsorName,
  contentType,
  engagementTime,
  onSubmit,
}: LeadCaptureFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    phone: "",
    jobTitle: "",
    interests: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Determine lead quality based on engagement time
  const getLeadQuality = (time: number): "hot" | "warm" | "cool" => {
    if (time >= 300) return "hot" // 5+ minutes
    if (time >= 180) return "warm" // 3-5 minutes
    return "cool" // < 3 minutes
  }

  const leadQuality = getLeadQuality(engagementTime)
  const leadQualityColor = {
    hot: "bg-red-500",
    warm: "bg-yellow-500",
    cool: "bg-accent",
  }[leadQuality]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Validate required fields
    if (!formData.email || !formData.fullName) {
      toast.error("Please fill in all required fields")
      setIsSubmitting(false)
      return
    }

    // Create lead data object
    const leadData: LeadData = {
      ...formData,
      sponsorName,
      contentType,
      engagementTime,
      capturedAt: new Date().toISOString(),
      leadQuality,
    }

    try {
      // Save to localStorage
      const existingLeads = localStorage.getItem("gkls_leads")
      const leads = existingLeads ? JSON.parse(existingLeads) : []
      leads.push(leadData)
      localStorage.setItem("gkls_leads", JSON.stringify(leads))

      // Save to IndexedDB for more robust storage
      if ("indexedDB" in window) {
        const request = indexedDB.open("gkls-analytics-db", 1)

        request.onupgradeneeded = (event) => {
          const db = (event.target as IDBOpenDBRequest).result
          if (!db.objectStoreNames.contains("leads")) {
            db.createObjectStore("leads", { keyPath: "id", autoIncrement: true })
          }
        }

        request.onsuccess = (event) => {
          const db = (event.target as IDBOpenDBRequest).result
          const transaction = db.transaction(["leads"], "readwrite")
          const store = transaction.objectStore("leads")
          store.add({
            ...leadData,
            id: Date.now() + Math.random(),
          })
        }
      }

      // Call optional callback
      if (onSubmit) {
        onSubmit(leadData)
      }

      setIsSubmitted(true)
      toast.success("Thank you! Your information has been submitted.")

      // Auto-close after 3 seconds
      setTimeout(() => {
        onClose()
        // Reset form for next time
        setTimeout(() => {
          setIsSubmitted(false)
          setFormData({
            fullName: "",
            email: "",
            company: "",
            phone: "",
            jobTitle: "",
            interests: "",
          })
        }, 500)
      }, 3000)
    } catch (error) {
      console.error("Error submitting lead:", error)
      toast.error("Failed to submit. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <Card className="max-w-lg w-full max-h-[90vh] overflow-y-auto ar-glow">
        {!isSubmitted ? (
          <>
            <CardHeader className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-4 top-4"
                onClick={onClose}
              >
                <X className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-primary/20">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Stay Connected with {sponsorName}</CardTitle>
                  <CardDescription>
                    You engaged with {contentType} for {Math.floor(engagementTime / 60)} min{" "}
                    {engagementTime % 60}s
                  </CardDescription>
                </div>
              </div>
              <Badge className={`${leadQualityColor} w-fit`}>
                {leadQuality.charAt(0).toUpperCase() + leadQuality.slice(1)} Lead
              </Badge>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium flex items-center gap-2 mb-2">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    Company
                  </label>
                  <Input
                    type="text"
                    placeholder="Acme Corporation"
                    value={formData.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium flex items-center gap-2 mb-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    placeholder="+27 12 345 6789"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium flex items-center gap-2 mb-2">
                    <Briefcase className="w-4 h-4 text-muted-foreground" />
                    Job Title
                  </label>
                  <Input
                    type="text"
                    placeholder="Network Engineer"
                    value={formData.jobTitle}
                    onChange={(e) => handleChange("jobTitle", e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium flex items-center gap-2 mb-2">
                    <MessageSquare className="w-4 h-4 text-muted-foreground" />
                    What interests you about our solutions?
                  </label>
                  <textarea
                    className="w-full min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="Tell us more about your needs..."
                    value={formData.interests}
                    onChange={(e) => handleChange("interests", e.target.value)}
                  />
                </div>

                <div className="pt-4 space-y-3">
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit & Get More Info"}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Your information will be shared with {sponsorName} and GKLS organizers for
                    follow-up.
                  </p>
                </div>
              </form>
            </CardContent>
          </>
        ) : (
          <CardContent className="py-12">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 rounded-full bg-chart-3/20 ar-glow">
                  <CheckCircle className="w-16 h-16 text-chart-3 animate-bounce" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                <p className="text-muted-foreground">
                  {sponsorName} will be in touch soon with more information.
                </p>
              </div>
              <div className="flex gap-2 justify-center">
                <Badge className="bg-primary">
                  Lead Quality: {leadQuality.charAt(0).toUpperCase() + leadQuality.slice(1)}
                </Badge>
                <Badge variant="outline">
                  Engagement: {Math.floor(engagementTime / 60)}:{String(engagementTime % 60).padStart(2, "0")}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">Closing automatically...</p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}

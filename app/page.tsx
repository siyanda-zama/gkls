"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Phone, Building, FileText, Loader2, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"

// GKLS Dot Grid Component
function GKLSDots({ className = "" }: { className?: string }) {
  return (
    <div className={`gkls-dots animated ${className}`}>
      <span /><span /><span />
      <span /><span /><span />
      <span /><span /><span />
    </div>
  )
}

export default function RegistrationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    ticketType: 'General' as 'General' | 'VIP' | 'Student' | 'Speaker',
    organization: '',
    notes: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed')
      }

      setIsSuccess(true)
      toast.success('Registration successful! See you at GKLS 2025!')
    } catch (error: any) {
      toast.error(error.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen header-gradient flex items-center justify-center p-6">
        <Card className="max-w-md w-full p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Registration Confirmed!</h2>
            <p className="text-muted-foreground">
              Thank you for registering for GKLS 2025. You'll receive a confirmation email shortly.
            </p>
          </div>
          <Button
            onClick={() => {
              setIsSuccess(false)
              setFormData({
                fullName: '',
                email: '',
                phone: '',
                ticketType: 'General',
                organization: '',
                notes: '',
              })
            }}
            variant="outline"
          >
            Register Another Person
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen header-gradient flex flex-col relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <Image src="/gkls-bg-2.jpg" alt="" fill className="object-cover" unoptimized />
      </div>

      {/* Geometric Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="gkls-geometric w-32 h-32 top-10 right-[-20px] opacity-30 ar-float" />
        <div className="absolute top-16 right-16 opacity-40">
          <GKLSDots />
        </div>
      </div>

      {/* Header */}
      <div className="pt-safe px-6 py-8 text-center fade-in relative z-10">
        <div className="inline-block mb-4 crown-shine">
          <Image src="/gkls-logo.png" alt="GKLS" width={200} height={200} priority unoptimized className="w-48 h-auto drop-shadow-2xl" />
        </div>
        <h2 className="text-white/90 text-sm font-semibold tracking-[0.2em] uppercase slide-up">
          Global Kingdom Leadership Summit
        </h2>
        <Badge className="mt-4 bg-[var(--secondary)]">Leadership Summit 2025</Badge>
      </div>

      {/* Registration Form */}
      <div className="flex-1 bg-background rounded-t-[32px] px-6 py-8 slide-up shadow-xl relative z-10">
        <div className="gold-accent-line w-16 mx-auto mb-6 rounded-full" />

        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Register for GKLS 2025</h1>
            <p className="text-muted-foreground">Secure your spot at the premier leadership summit</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-semibold">Full Name *</Label>
              <div className="relative">
                <User className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="fullName"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="John Doe"
                  className="mobile-input pl-12 h-14"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="mobile-input pl-12 h-14"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-semibold">Phone Number *</Label>
              <div className="relative">
                <Phone className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+27 12 345 6789"
                  className="mobile-input pl-12 h-14"
                />
              </div>
            </div>

            {/* Ticket Type */}
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Ticket Type *</Label>
              <div className="grid grid-cols-2 gap-3">
                {(['General', 'VIP', 'Student', 'Speaker'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, ticketType: type })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.ticketType === type
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="font-semibold">{type}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Organization */}
            <div className="space-y-2">
              <Label htmlFor="organization" className="text-sm font-semibold">Organization (Optional)</Label>
              <div className="relative">
                <Building className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <Input
                  id="organization"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="Your Organization"
                  className="mobile-input pl-12 h-14"
                />
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-sm font-semibold">Additional Notes (Optional)</Label>
              <div className="relative">
                <FileText className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                <textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any special requirements or dietary restrictions..."
                  className="mobile-input pl-12 min-h-[100px] pt-4 w-full"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full mobile-button h-14 text-base font-semibold bg-gradient-to-r from-primary to-secondary hover:opacity-90"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'Complete Registration'
              )}
            </Button>
          </form>

          {/* Staff/Admin Links */}
          <div className="mt-8 text-center space-x-4 text-sm">
            <a href="/staff" className="text-primary hover:underline">Staff Portal</a>
            <span className="text-muted-foreground">•</span>
            <a href="/admin" className="text-primary hover:underline">Organizer Dashboard</a>
          </div>
        </div>
      </div>
    </div>
  )
}

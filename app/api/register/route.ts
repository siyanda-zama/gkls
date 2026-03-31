import { NextRequest, NextResponse } from 'next/server'
import { addRegistration, isDuplicateEmail } from '@/lib/db'
import { z } from 'zod'

const registrationSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  ticketType: z.enum(['General', 'VIP', 'Student', 'Speaker']),
  organization: z.string().optional(),
  notes: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validation = registrationSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.flatten() },
        { status: 400 }
      )
    }

    const data = validation.data

    // Check for duplicate email
    const isDuplicate = await isDuplicateEmail(data.email)
    if (isDuplicate) {
      return NextResponse.json(
        { error: 'This email is already registered' },
        { status: 409 }
      )
    }

    // Add registration
    const registration = await addRegistration(data)

    return NextResponse.json(
      { success: true, registration },
      { status: 201 }
    )
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

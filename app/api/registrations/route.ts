import { NextResponse } from 'next/server'
import { getRegistrations } from '@/lib/db'

export async function GET() {
  try {
    const registrations = await getRegistrations()
    return NextResponse.json({ registrations, count: registrations.length })
  } catch (error) {
    console.error('Error fetching registrations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch registrations' },
      { status: 500 }
    )
  }
}

import fs from 'fs/promises'
import path from 'path'
import { randomUUID } from 'crypto'

// In-memory store as fallback for serverless (Vercel)
let memoryStore: Registration[] = []
let useMemoryStore = false

export interface Registration {
  id: string
  fullName: string
  email: string
  phone: string
  ticketType: 'General' | 'VIP' | 'Student' | 'Speaker'
  organization?: string
  notes?: string
  createdAt: string
}

const DB_PATH = path.join(process.cwd(), 'data', 'registrations.json')

// Initialize database
async function initDB() {
  try {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true })
    try {
      await fs.access(DB_PATH)
    } catch {
      await fs.writeFile(DB_PATH, JSON.stringify([]))
    }
  } catch (error) {
    console.warn('⚠️ File system unavailable (serverless environment). Using in-memory storage.')
    useMemoryStore = true
  }
}

// Read all registrations
export async function getRegistrations(): Promise<Registration[]> {
  await initDB()

  if (useMemoryStore) {
    return memoryStore
  }

  try {
    const data = await fs.readFile(DB_PATH, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error('Error reading registrations:', error)
    return []
  }
}

// Add new registration
export async function addRegistration(data: Omit<Registration, 'id' | 'createdAt'>): Promise<Registration> {
  await initDB()

  const newRegistration: Registration = {
    ...data,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  }

  if (useMemoryStore) {
    memoryStore.push(newRegistration)
    return newRegistration
  }

  try {
    const registrations = await getRegistrations()
    registrations.push(newRegistration)
    await fs.writeFile(DB_PATH, JSON.stringify(registrations, null, 2))
    return newRegistration
  } catch (error) {
    console.error('Error saving registration:', error)
    // Fallback to memory
    memoryStore.push(newRegistration)
    useMemoryStore = true
    return newRegistration
  }
}

// Check for duplicate email
export async function isDuplicateEmail(email: string): Promise<boolean> {
  const registrations = await getRegistrations()
  return registrations.some(r => r.email.toLowerCase() === email.toLowerCase())
}

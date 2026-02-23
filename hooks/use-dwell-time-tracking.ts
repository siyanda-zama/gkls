import { useState, useEffect, useRef, useCallback } from "react"

interface DwellTimeData {
  contentId: string
  contentType: "sponsor_booth" | "ar_experience" | "research_poster" | "navigation" | "networking"
  contentName: string
  startTime: number
  endTime?: number
  duration: number
  isActive: boolean
}

interface UseDwellTimeTrackingResult {
  startTracking: (contentId: string, contentType: DwellTimeData["contentType"], contentName: string) => void
  stopTracking: () => DwellTimeData | null
  currentDwellTime: number
  isTracking: boolean
  getAllDwellTimes: () => DwellTimeData[]
  getAverageDwellTime: (contentType?: DwellTimeData["contentType"]) => number
  getTotalDwellTime: (contentType?: DwellTimeData["contentType"]) => number
}

const STORAGE_KEY = "gkls_dwell_times"
const IDLE_THRESHOLD = 30000 // 30 seconds of inactivity = user left content

export function useDwellTimeTracking(): UseDwellTimeTrackingResult {
  const [currentSession, setCurrentSession] = useState<DwellTimeData | null>(null)
  const [currentDwellTime, setCurrentDwellTime] = useState(0)
  const [isTracking, setIsTracking] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const lastActivityRef = useRef<number>(Date.now())
  const idleCheckIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Load dwell times from IndexedDB/localStorage
  const loadDwellTimes = useCallback((): DwellTimeData[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error("Error loading dwell times:", error)
      return []
    }
  }, [])

  // Save dwell time to storage
  const saveDwellTime = useCallback((dwellTime: DwellTimeData) => {
    try {
      const existing = loadDwellTimes()
      const updated = [...existing, dwellTime]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))

      // Also attempt to save to IndexedDB for more persistent storage
      if ("indexedDB" in window) {
        const request = indexedDB.open("gkls-analytics-db", 1)

        request.onsuccess = (event) => {
          const db = (event.target as IDBOpenDBRequest).result
          if (db.objectStoreNames.contains("dwellTimes")) {
            const transaction = db.transaction(["dwellTimes"], "readwrite")
            const store = transaction.objectStore("dwellTimes")
            store.add({
              ...dwellTime,
              id: Date.now() + Math.random(), // Unique ID
              timestamp: new Date().toISOString(),
            })
          }
        }
      }
    } catch (error) {
      console.error("Error saving dwell time:", error)
    }
  }, [loadDwellTimes])

  // Reset activity timer on user interaction
  const resetActivity = useCallback(() => {
    lastActivityRef.current = Date.now()
  }, [])

  // Check for idle state
  useEffect(() => {
    if (isTracking) {
      const events = ["mousedown", "mousemove", "keypress", "scroll", "touchstart"]
      events.forEach((event) => window.addEventListener(event, resetActivity))

      // Check for idle every 5 seconds
      idleCheckIntervalRef.current = setInterval(() => {
        const timeSinceActivity = Date.now() - lastActivityRef.current
        if (timeSinceActivity > IDLE_THRESHOLD && currentSession) {
          // User has been idle - pause tracking
          console.log("User idle, pausing dwell time tracking")
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
          }
        } else if (!intervalRef.current && currentSession) {
          // User is active again - resume tracking
          startInterval()
        }
      }, 5000)

      return () => {
        events.forEach((event) => window.removeEventListener(event, resetActivity))
        if (idleCheckIntervalRef.current) {
          clearInterval(idleCheckIntervalRef.current)
        }
      }
    }
  }, [isTracking, resetActivity, currentSession])

  // Start dwell time interval
  const startInterval = useCallback(() => {
    if (intervalRef.current) return

    intervalRef.current = setInterval(() => {
      setCurrentDwellTime((prev) => prev + 1)
    }, 1000)
  }, [])

  // Start tracking dwell time
  const startTracking = useCallback(
    (contentId: string, contentType: DwellTimeData["contentType"], contentName: string) => {
      // Stop any existing tracking
      if (currentSession) {
        stopTracking()
      }

      const newSession: DwellTimeData = {
        contentId,
        contentType,
        contentName,
        startTime: Date.now(),
        duration: 0,
        isActive: true,
      }

      setCurrentSession(newSession)
      setCurrentDwellTime(0)
      setIsTracking(true)
      lastActivityRef.current = Date.now()
      startInterval()

      console.log(`Started dwell time tracking for: ${contentName} (${contentType})`)
    },
    [currentSession, startInterval]
  )

  // Stop tracking and save dwell time
  const stopTracking = useCallback((): DwellTimeData | null => {
    if (!currentSession) return null

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    if (idleCheckIntervalRef.current) {
      clearInterval(idleCheckIntervalRef.current)
      idleCheckIntervalRef.current = null
    }

    const completedSession: DwellTimeData = {
      ...currentSession,
      endTime: Date.now(),
      duration: currentDwellTime,
      isActive: false,
    }

    // Only save if user spent at least 3 seconds (to filter accidental views)
    if (completedSession.duration >= 3) {
      saveDwellTime(completedSession)
      console.log(
        `Stopped dwell time tracking: ${completedSession.contentName} - ${completedSession.duration}s`
      )
    }

    setCurrentSession(null)
    setCurrentDwellTime(0)
    setIsTracking(false)

    return completedSession
  }, [currentSession, currentDwellTime, saveDwellTime])

  // Get all recorded dwell times
  const getAllDwellTimes = useCallback((): DwellTimeData[] => {
    return loadDwellTimes()
  }, [loadDwellTimes])

  // Calculate average dwell time
  const getAverageDwellTime = useCallback(
    (contentType?: DwellTimeData["contentType"]): number => {
      const allTimes = loadDwellTimes()
      const filtered = contentType
        ? allTimes.filter((t) => t.contentType === contentType)
        : allTimes

      if (filtered.length === 0) return 0

      const total = filtered.reduce((sum, t) => sum + t.duration, 0)
      return Math.round(total / filtered.length)
    },
    [loadDwellTimes]
  )

  // Calculate total dwell time
  const getTotalDwellTime = useCallback(
    (contentType?: DwellTimeData["contentType"]): number => {
      const allTimes = loadDwellTimes()
      const filtered = contentType
        ? allTimes.filter((t) => t.contentType === contentType)
        : allTimes

      return filtered.reduce((sum, t) => sum + t.duration, 0)
    },
    [loadDwellTimes]
  )

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (idleCheckIntervalRef.current) {
        clearInterval(idleCheckIntervalRef.current)
      }
    }
  }, [])

  return {
    startTracking,
    stopTracking,
    currentDwellTime,
    isTracking,
    getAllDwellTimes,
    getAverageDwellTime,
    getTotalDwellTime,
  }
}

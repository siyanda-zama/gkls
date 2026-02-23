"use client"

import { useEffect, useRef, useState } from "react"

interface EngagementMetrics {
  sessionId: string
  startTime: number
  totalEngagementTime: number
  interactionCount: number
  arUsageTime: number
  sponsorInteractions: number
  networkingConnections: number
  treasureItemsCollected: number
  achievementsUnlocked: number
}

interface EngagementEvent {
  type: "interaction" | "ar_view" | "sponsor_visit" | "connection" | "treasure" | "achievement"
  timestamp: number
  data?: any
}

export function useEngagementTracking(userId?: string) {
  const [metrics, setMetrics] = useState<EngagementMetrics>({
    sessionId: "",
    startTime: Date.now(),
    totalEngagementTime: 0,
    interactionCount: 0,
    arUsageTime: 0,
    sponsorInteractions: 0,
    networkingConnections: 0,
    treasureItemsCollected: 0,
    achievementsUnlocked: 0,
  })

  const sessionStartRef = useRef(Date.now())
  const lastActiveRef = useRef(Date.now())
  const arStartTimeRef = useRef<number | null>(null)
  const eventsRef = useRef<EngagementEvent[]>([])

  // Generate session ID
  useEffect(() => {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    setMetrics((prev) => ({ ...prev, sessionId, startTime: Date.now() }))
    sessionStartRef.current = Date.now()
  }, [])

  // Track total engagement time
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now()
      const idleTime = now - lastActiveRef.current

      // Consider user idle if no activity for more than 30 seconds
      if (idleTime < 30000) {
        setMetrics((prev) => ({
          ...prev,
          totalEngagementTime: Math.floor((now - sessionStartRef.current) / 1000),
        }))
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Track user activity
  useEffect(() => {
    const updateActivity = () => {
      lastActiveRef.current = Date.now()
    }

    window.addEventListener("mousemove", updateActivity)
    window.addEventListener("keydown", updateActivity)
    window.addEventListener("touchstart", updateActivity)
    window.addEventListener("click", updateActivity)
    window.addEventListener("scroll", updateActivity)

    return () => {
      window.removeEventListener("mousemove", updateActivity)
      window.removeEventListener("keydown", updateActivity)
      window.removeEventListener("touchstart", updateActivity)
      window.removeEventListener("click", updateActivity)
      window.removeEventListener("scroll", updateActivity)
    }
  }, [])

  // Save metrics to IndexedDB periodically
  useEffect(() => {
    const saveMetrics = async () => {
      try {
        if (!("indexedDB" in window)) return

        const request = indexedDB.open("gkls-analytics-db", 1)

        request.onupgradeneeded = (event: any) => {
          const db = event.target.result
          if (!db.objectStoreNames.contains("metrics")) {
            db.createObjectStore("metrics", { keyPath: "sessionId" })
          }
          if (!db.objectStoreNames.contains("events")) {
            db.createObjectStore("events", { autoIncrement: true })
          }
        }

        request.onsuccess = (event: any) => {
          const db = event.target.result
          const transaction = db.transaction(["metrics", "events"], "readwrite")

          // Save metrics
          const metricsStore = transaction.objectStore("metrics")
          metricsStore.put({
            ...metrics,
            userId,
            updatedAt: Date.now(),
          })

          // Save events
          const eventsStore = transaction.objectStore("events")
          eventsRef.current.forEach((event) => {
            eventsStore.add({
              sessionId: metrics.sessionId,
              userId,
              ...event,
            })
          })

          eventsRef.current = []

          transaction.oncomplete = () => {
            db.close()
          }
        }
      } catch (error) {
        console.error("Failed to save engagement metrics:", error)
      }
    }

    const interval = setInterval(saveMetrics, 10000) // Save every 10 seconds
    return () => clearInterval(interval)
  }, [metrics, userId])

  // Track interactions
  const trackInteraction = (type: EngagementEvent["type"], data?: any) => {
    lastActiveRef.current = Date.now()

    const event: EngagementEvent = {
      type,
      timestamp: Date.now(),
      data,
    }

    eventsRef.current.push(event)

    setMetrics((prev) => {
      const updates: Partial<EngagementMetrics> = {
        interactionCount: prev.interactionCount + 1,
      }

      switch (type) {
        case "sponsor_visit":
          updates.sponsorInteractions = prev.sponsorInteractions + 1
          break
        case "connection":
          updates.networkingConnections = prev.networkingConnections + 1
          break
        case "treasure":
          updates.treasureItemsCollected = prev.treasureItemsCollected + 1
          break
        case "achievement":
          updates.achievementsUnlocked = prev.achievementsUnlocked + 1
          break
      }

      return { ...prev, ...updates }
    })
  }

  // Track AR usage time
  const startARTracking = () => {
    arStartTimeRef.current = Date.now()
  }

  const stopARTracking = () => {
    if (arStartTimeRef.current) {
      const arDuration = Math.floor((Date.now() - arStartTimeRef.current) / 1000)
      setMetrics((prev) => ({
        ...prev,
        arUsageTime: prev.arUsageTime + arDuration,
      }))
      arStartTimeRef.current = null
    }
  }

  // Calculate ROI metrics
  const getROIMetrics = () => {
    const engagementMinutes = metrics.totalEngagementTime / 60
    const avgTimePerInteraction =
      metrics.interactionCount > 0 ? metrics.totalEngagementTime / metrics.interactionCount : 0

    return {
      ...metrics,
      engagementMinutes,
      avgTimePerInteraction,
      meetsROITarget: engagementMinutes >= 3, // Target: ≥3 minutes
      engagementRate:
        metrics.sponsorInteractions > 0
          ? (metrics.sponsorInteractions / metrics.interactionCount) * 100
          : 0,
      arEngagementRate: metrics.totalEngagementTime > 0 ? (metrics.arUsageTime / metrics.totalEngagementTime) * 100 : 0,
    }
  }

  return {
    metrics,
    trackInteraction,
    startARTracking,
    stopARTracking,
    getROIMetrics,
  }
}

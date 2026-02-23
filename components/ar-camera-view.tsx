"use client"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CameraPermission } from "./camera-permission"
import { ArrowRight, ArrowLeft, ArrowUp, CheckCircle, MapPin, Trophy, X, Navigation } from "lucide-react"

interface AROverlay {
  id: string
  type: "navigation" | "qr-scan" | "treasure" | "booth" | "poster"
  x: number
  y: number
  distance: number
  content: any
}

interface ARCameraViewProps {
  mode: "navigation" | "qr-scan" | "treasure-hunt" | "booth-scan" | "poster-scan"
  onClose: () => void
  onSuccess?: (data: any) => void
  targetLocation?: string
  onPointsEarned?: (points: number) => void
}

export function ARCameraView({ mode, onClose, onSuccess, targetLocation, onPointsEarned }: ARCameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [overlays, setOverlays] = useState<AROverlay[]>([])
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<any>(null)
  const [navigationStep, setNavigationStep] = useState(0)
  const [userPosition, setUserPosition] = useState({ x: 0, y: 0 })
  const [orientation, setOrientation] = useState(0)
  const [isMoving, setIsMoving] = useState(false)

  useEffect(() => {
    const lastPosition = { x: 0, y: 0 }
    let motionTimeout: NodeJS.Timeout

    const handleDeviceMotion = (event: DeviceMotionEvent) => {
      const acceleration = event.accelerationIncludingGravity
      if (acceleration && (Math.abs(acceleration.x || 0) > 1 || Math.abs(acceleration.y || 0) > 1)) {
        setIsMoving(true)

        // Simulate position change based on motion
        setUserPosition((prev) => ({
          x: prev.x + (acceleration.x || 0) * 0.1,
          y: prev.y + (acceleration.y || 0) * 0.1,
        }))

        clearTimeout(motionTimeout)
        motionTimeout = setTimeout(() => setIsMoving(false), 1000)
      }
    }

    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      if (event.alpha !== null) {
        setOrientation(event.alpha)
      }
    }

    // Request motion permissions for iOS
    if (
      typeof DeviceMotionEvent !== "undefined" &&
      typeof (DeviceMotionEvent as any).requestPermission === "function"
    ) {
      ;(DeviceMotionEvent as any).requestPermission().then((response: string) => {
        if (response === "granted") {
          window.addEventListener("devicemotion", handleDeviceMotion)
          window.addEventListener("deviceorientation", handleDeviceOrientation)
        }
      })
    } else {
      window.addEventListener("devicemotion", handleDeviceMotion)
      window.addEventListener("deviceorientation", handleDeviceOrientation)
    }

    return () => {
      window.removeEventListener("devicemotion", handleDeviceMotion)
      window.removeEventListener("deviceorientation", handleDeviceOrientation)
      clearTimeout(motionTimeout)
    }
  }, [])

  useEffect(() => {
    if (overlays.length > 0) {
      const updatedOverlays = overlays.map((overlay) => {
        const dx = overlay.x - userPosition.x
        const dy = overlay.y - userPosition.y
        const distance = Math.sqrt(dx * dx + dy * dy) * 10 // Scale for realistic distances

        return {
          ...overlay,
          distance: Math.max(1, Math.round(distance)),
        }
      })
      setOverlays(updatedOverlays)
    }
  }, [userPosition])

  const handlePermissionGranted = (mediaStream: MediaStream) => {
    setStream(mediaStream)
    if (videoRef.current) {
      videoRef.current.srcObject = mediaStream
    }

    // Generate AR overlays after camera is ready
    setTimeout(() => {
      generateAROverlays()
    }, 1000)
  }

  const handlePermissionDenied = () => {
    onClose()
  }

  const generateAROverlays = () => {
    const newOverlays: AROverlay[] = []

    if (mode === "navigation") {
      newOverlays.push({
        id: "nav-arrow-1",
        type: "navigation",
        x: 60,
        y: 50,
        distance: 15,
        content: {
          direction: "right",
          instruction: "Turn right towards Hall A",
          step: 1,
          totalSteps: 3,
        },
      })
      newOverlays.push({
        id: "nav-arrow-2",
        type: "navigation",
        x: 80,
        y: 30,
        distance: 35,
        content: {
          direction: "straight",
          instruction: "Continue straight to entrance",
          step: 2,
          totalSteps: 3,
        },
      })
      newOverlays.push({
        id: "destination",
        type: "navigation",
        x: 90,
        y: 20,
        distance: 50,
        content: {
          direction: "destination",
          instruction: targetLocation || "Main Hall",
          step: 3,
          totalSteps: 3,
        },
      })
    } else if (mode === "treasure-hunt") {
      newOverlays.push({
        id: "treasure-1",
        type: "treasure",
        x: 30,
        y: 70,
        distance: 25,
        content: { name: "Innovation Corner", points: 50, discovered: false },
      })
      newOverlays.push({
        id: "treasure-2",
        type: "treasure",
        x: 70,
        y: 30,
        distance: 40,
        content: { name: "Networking Lounge", points: 75, discovered: false },
      })
      newOverlays.push({
        id: "treasure-3",
        type: "treasure",
        x: 20,
        y: 20,
        distance: 60,
        content: { name: "Tech Showcase", points: 100, discovered: false },
      })
    } else if (mode === "booth-scan") {
      newOverlays.push({
        id: "booth-1",
        type: "booth",
        x: 50,
        y: 50,
        distance: 12,
        content: {
          name: "TechCorp Solutions",
          description: "Leading provider of 5G infrastructure and IoT solutions for smart cities",
          booth: "A12",
          products: ["5G Base Stations", "IoT Sensors", "Network Analytics"],
          contact: "booth-a12@techcorp.com",
        },
      })
      newOverlays.push({
        id: "booth-2",
        type: "booth",
        x: 75,
        y: 35,
        distance: 28,
        content: {
          name: "Vodacom Innovation Lab",
          description: "Showcasing next-generation mobile technologies and AI solutions",
          booth: "B05",
          products: ["AI Network Optimization", "Edge Computing", "Digital Twins"],
          contact: "innovation@vodacom.co.za",
        },
      })
    }

    setOverlays(newOverlays)
  }

  const getDirectionArrow = (direction: string) => {
    switch (direction) {
      case "left":
        return <ArrowLeft className="w-6 h-6 text-white" />
      case "right":
        return <ArrowRight className="w-6 h-6 text-white" />
      case "straight":
        return <ArrowUp className="w-6 h-6 text-white" />
      case "destination":
        return <Navigation className="w-6 h-6 text-white" />
      default:
        return <ArrowRight className="w-6 h-6 text-white" />
    }
  }

  const handleOverlayClick = (overlay: AROverlay) => {
    if (overlay.type === "navigation") {
      if (overlay.distance <= 5) {
        setNavigationStep((prev) => prev + 1)
        if (navigationStep >= 2) {
          setScanResult({
            type: "navigation_complete",
            message: `Successfully arrived at ${targetLocation || "destination"}!`,
            success: true,
          })
          setTimeout(() => {
            onSuccess?.({ destination: targetLocation, completed: true })
          }, 2000)
        } else {
          setScanResult({
            type: "waypoint_reached",
            message: `Waypoint ${overlay.content.step} reached! Continue to next waypoint.`,
            success: true,
          })
          setTimeout(() => setScanResult(null), 1500)
        }
      } else {
        setScanResult({
          type: "too_far",
          message: `Move closer to the waypoint (${overlay.distance}m away)`,
          success: false,
        })
        setTimeout(() => setScanResult(null), 2000)
      }
    } else if (overlay.type === "treasure") {
      if (overlay.distance <= 8) {
        const points = overlay.content.points
        onPointsEarned?.(points)
        setScanResult({
          type: "treasure_found",
          message: `Discovered ${overlay.content.name}! +${points} points`,
          success: true,
          points,
        })
        setTimeout(() => {
          onSuccess?.({ treasure: overlay.content.name, points })
        }, 2000)
      } else {
        setScanResult({
          type: "too_far",
          message: `Get closer to discover this treasure (${overlay.distance}m away)`,
          success: false,
        })
        setTimeout(() => setScanResult(null), 2000)
      }
    } else if (overlay.type === "booth") {
      if (overlay.distance <= 10) {
        setScanResult({
          type: "booth_info",
          message: overlay.content.name,
          success: true,
          booth: overlay.content,
        })
      } else {
        setScanResult({
          type: "too_far",
          message: `Move closer to scan booth information (${overlay.distance}m away)`,
          success: false,
        })
        setTimeout(() => setScanResult(null), 2000)
      }
    }
  }

  const simulateQRScan = () => {
    setIsScanning(true)
    setTimeout(() => {
      const mockProfile = {
        name: "Dr. Sarah Johnson",
        title: "Senior Research Engineer",
        company: "Vodacom Research",
        interests: ["5G Networks", "IoT", "Edge Computing", "Network Security"],
        strengths: ["Network Optimization", "Protocol Design", "System Architecture", "AI/ML"],
        email: "sarah.johnson@vodacom.com",
        linkedin: "linkedin.com/in/sarahjohnson",
        phone: "+27 82 123 4567",
        bio: "Leading researcher in 5G network optimization with 10+ years experience in telecommunications.",
      }
      setScanResult({
        type: "qr_profile",
        success: true,
        profile: mockProfile,
      })
      setIsScanning(false)
      onSuccess?.(mockProfile)
    }, 2000)
  }

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [stream])

  if (!stream) {
    return (
      <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <CameraPermission
          onPermissionGranted={handlePermissionGranted}
          onPermissionDenied={handlePermissionDenied}
          title={`${mode.replace("-", " ").toUpperCase()} - Camera Required`}
          description="Enable camera access to use AR features with real-time tracking"
        />
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Camera View */}
      <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />

      {isMoving && (
        <div className="absolute top-4 left-4 bg-chart-3/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-white text-sm font-medium">Moving...</span>
        </div>
      )}

      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm p-2 rounded-full">
        <div
          className="w-8 h-8 border-2 border-white rounded-full relative"
          style={{ transform: `rotate(${orientation}deg)` }}
        >
          <div className="absolute top-0 left-1/2 w-0.5 h-3 bg-red-500 transform -translate-x-1/2"></div>
        </div>
      </div>

      {/* AR Overlays */}
      <div className="absolute inset-0">
        {overlays.map((overlay) => (
          <div
            key={overlay.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ left: `${overlay.x}%`, top: `${overlay.y}%` }}
            onClick={() => handleOverlayClick(overlay)}
          >
            {overlay.type === "navigation" && (
              <div className="flex flex-col items-center space-y-2 animate-pulse">
                <div
                  className={`p-3 rounded-full ${overlay.distance <= 5 ? "bg-chart-3/90" : "bg-primary/90"} backdrop-blur-sm`}
                >
                  {getDirectionArrow(overlay.content.direction)}
                </div>
                <Badge
                  className={`${overlay.distance <= 5 ? "bg-chart-3/90" : "bg-primary/90"} backdrop-blur-sm text-white`}
                >
                  {overlay.distance}m
                </Badge>
                <p className="text-white text-sm bg-black/50 px-2 py-1 rounded text-center max-w-32">
                  {overlay.content.instruction}
                </p>
                <Badge variant="outline" className="bg-black/50 text-white border-white/30">
                  Step {overlay.content.step}/{overlay.content.totalSteps}
                </Badge>
              </div>
            )}

            {overlay.type === "treasure" && (
              <div className="flex flex-col items-center space-y-2 animate-bounce">
                <div
                  className={`p-3 rounded-full ${overlay.distance <= 8 ? "bg-accent/90" : "bg-accent/50"} backdrop-blur-sm`}
                >
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <Badge
                  className={`${overlay.distance <= 8 ? "bg-accent/90" : "bg-accent/50"} backdrop-blur-sm text-white`}
                >
                  {overlay.distance}m
                </Badge>
                <Badge className="bg-accent/90 backdrop-blur-sm text-white">+{overlay.content.points} pts</Badge>
                <p className="text-white text-sm bg-black/50 px-2 py-1 rounded text-center max-w-32">
                  {overlay.content.name}
                </p>
              </div>
            )}

            {overlay.type === "booth" && (
              <div className="flex flex-col items-center space-y-2">
                <div
                  className={`p-3 rounded-full ${overlay.distance <= 10 ? "bg-chart-3/90" : "bg-chart-3/50"} backdrop-blur-sm`}
                >
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <Badge
                  className={`${overlay.distance <= 10 ? "bg-chart-3/90" : "bg-chart-3/50"} backdrop-blur-sm text-white`}
                >
                  {overlay.distance}m
                </Badge>
                <div className="bg-black/80 backdrop-blur-sm p-3 rounded-lg max-w-xs">
                  <h3 className="text-white font-semibold text-sm">{overlay.content.name}</h3>
                  <p className="text-white/80 text-xs">{overlay.content.description}</p>
                  <Badge className="mt-2">{overlay.content.booth}</Badge>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* QR Scan Mode */}
      {mode === "qr-scan" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-64 h-64 border-4 border-primary rounded-lg relative">
            <div className="absolute inset-0 border-4 border-transparent">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary"></div>
            </div>
            {isScanning && (
              <div className="absolute inset-0 bg-primary/20 animate-pulse flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>
          <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2">
            <Button onClick={simulateQRScan} disabled={isScanning} className="bg-primary/90 backdrop-blur-sm">
              {isScanning ? "Scanning..." : "Tap to Scan QR Code"}
            </Button>
          </div>
        </div>
      )}

      {/* Scan Result Modal */}
      {scanResult && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-4">
          <Card className="max-w-md w-full">
            <CardContent className="p-6 text-center">
              {scanResult.success ? (
                <CheckCircle className="w-12 h-12 text-chart-3 mx-auto mb-4" />
              ) : (
                <X className="w-12 h-12 text-red-500 mx-auto mb-4" />
              )}

              {scanResult.type === "qr_profile" && (
                <div className="space-y-4 text-left">
                  <div className="text-center">
                    <h3 className="text-xl font-bold">{scanResult.profile.name}</h3>
                    <p className="text-muted-foreground">{scanResult.profile.title}</p>
                    <p className="text-muted-foreground">{scanResult.profile.company}</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Bio:</h4>
                    <p className="text-sm text-muted-foreground">{scanResult.profile.bio}</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Interests:</h4>
                    <div className="flex flex-wrap gap-2">
                      {scanResult.profile.interests.map((interest: string, idx: number) => (
                        <Badge key={idx} variant="secondary">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Strengths:</h4>
                    <div className="flex flex-wrap gap-2">
                      {scanResult.profile.strengths.map((strength: string, idx: number) => (
                        <Badge key={idx} variant="outline">
                          {strength}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1 text-sm">
                    <p>
                      <strong>Email:</strong> {scanResult.profile.email}
                    </p>
                    <p>
                      <strong>Phone:</strong> {scanResult.profile.phone}
                    </p>
                    <p>
                      <strong>LinkedIn:</strong> {scanResult.profile.linkedin}
                    </p>
                  </div>
                </div>
              )}

              {scanResult.type === "treasure_found" && (
                <div className="space-y-4">
                  <Trophy className="w-16 h-16 text-accent mx-auto" />
                  <h3 className="text-xl font-bold text-accent">Treasure Found!</h3>
                  <p>{scanResult.message}</p>
                </div>
              )}

              {scanResult.type === "navigation_complete" && (
                <div className="space-y-4">
                  <CheckCircle className="w-16 h-16 text-chart-3 mx-auto" />
                  <h3 className="text-xl font-bold text-chart-3">Destination Reached!</h3>
                  <p>{scanResult.message}</p>
                </div>
              )}

              {scanResult.type === "booth_info" && (
                <div className="space-y-4 text-left">
                  <div className="text-center">
                    <h3 className="text-xl font-bold">{scanResult.booth.name}</h3>
                    <Badge className="mt-2">Booth {scanResult.booth.booth}</Badge>
                  </div>
                  <p className="text-muted-foreground">{scanResult.booth.description}</p>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Products & Services:</h4>
                    <div className="flex flex-wrap gap-2">
                      {scanResult.booth.products.map((product: string, idx: number) => (
                        <Badge key={idx} variant="secondary">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm">
                    <strong>Contact:</strong> {scanResult.booth.contact}
                  </p>
                </div>
              )}

              {scanResult.type === "waypoint_reached" && (
                <div className="space-y-4">
                  <CheckCircle className="w-16 h-16 text-chart-3 mx-auto" />
                  <h3 className="text-xl font-bold text-chart-3">Waypoint Reached!</h3>
                  <p>{scanResult.message}</p>
                </div>
              )}

              {scanResult.type === "too_far" && (
                <div className="space-y-4">
                  <X className="w-16 h-16 text-red-500 mx-auto" />
                  <h3 className="text-xl font-bold text-red-500">Too Far!</h3>
                  <p>{scanResult.message}</p>
                </div>
              )}

              <Button onClick={() => setScanResult(null)} className="mt-6 w-full">
                {scanResult.success ? "Continue" : "Try Again"}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Close Button */}
      <Button
        onClick={onClose}
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white hover:bg-black/70"
      >
        <X className="w-6 h-6" />
      </Button>
    </div>
  )
}

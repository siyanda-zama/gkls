"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FullScreenARViewer } from "@/components/full-screen-ar-viewer"
import { Camera, MapPin, Navigation, Users, Presentation, ArrowUp, CheckCircle, AlertCircle, Compass, Zap } from "lucide-react"

const venueLocations = [
  {
    id: "hall-a",
    name: "Main Hall A",
    type: "session",
    icon: Presentation,
    description: "Opening Keynote: Future of 6G",
    time: "09:00 - 10:00",
    distance: 50,
    direction: "North",
    status: "live",
    x: 400,
    y: 200,
  },
  {
    id: "hall-b",
    name: "Conference Hall B",
    type: "session",
    icon: Presentation,
    description: "5G Network Optimization Panel",
    time: "10:30 - 11:30",
    distance: 75,
    direction: "East",
    status: "upcoming",
    x: 600,
    y: 300,
  },
  {
    id: "innovation-lab",
    name: "Innovation Lab",
    type: "demo",
    icon: Zap,
    description: "AR/VR Technology Demos",
    time: "All Day",
    distance: 120,
    direction: "South",
    status: "active",
    x: 300,
    y: 500,
  },
  {
    id: "networking-lounge",
    name: "Networking Lounge",
    type: "networking",
    icon: Users,
    description: "Connect with fellow delegates",
    time: "All Day",
    distance: 30,
    direction: "West",
    status: "active",
    x: 150,
    y: 350,
  },
]

// Helper function to get compass direction
const getCompassDirection = (heading: number) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  const index = Math.round(heading / 45) % 8
  return directions[index]
}

export function ARNavigation() {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)
  const [navigationActive, setNavigationActive] = useState(false)
  const [currentDistance, setCurrentDistance] = useState(0)
  const [hasArrived, setHasArrived] = useState(false)
  const [deviceOrientation, setDeviceOrientation] = useState({ alpha: 0, beta: 0, gamma: 0 })
  const [compassHeading, setCompassHeading] = useState(0)
  const [isARActive, setIsARActive] = useState(false)

  // Track device orientation for AR marker positioning
  useEffect(() => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      setDeviceOrientation({
        alpha: event.alpha || 0,
        beta: event.beta || 0,
        gamma: event.gamma || 0,
      })
      // Update compass heading
      if (event.alpha !== null) {
        setCompassHeading(Math.round(event.alpha))
      }
    }

    if (isARActive && window.DeviceOrientationEvent) {
      // Request permission on iOS 13+
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        (DeviceOrientationEvent as any).requestPermission()
          .then((permissionState: string) => {
            if (permissionState === 'granted') {
              window.addEventListener('deviceorientation', handleOrientation)
            }
          })
          .catch(console.error)
      } else {
        // Non-iOS devices
        window.addEventListener('deviceorientation', handleOrientation)
      }
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [isARActive])

  const startNavigation = (locationId: string) => {
    const location = venueLocations.find((loc) => loc.id === locationId)
    if (location) {
      setSelectedLocation(locationId)
      setCurrentDistance(location.distance)
      setNavigationActive(true)
      setHasArrived(false)
      setIsARActive(true)

      const walkingSimulation = setInterval(() => {
        setCurrentDistance((prev) => {
          const newDistance = Math.max(0, prev - Math.random() * 5)
          if (newDistance <= 5) {
            setHasArrived(true)
            setNavigationActive(false)
            clearInterval(walkingSimulation)
          }
          return newDistance
        })
      }, 1000)
    }
  }

  const closeARViewer = () => {
    setIsARActive(false)
    setNavigationActive(false)
    setHasArrived(false)
  }

  const selectedLocationData = venueLocations.find((loc) => loc.id === selectedLocation)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-destructive text-destructive-foreground"
      case "upcoming":
        return "bg-accent text-accent-foreground"
      case "active":
        return "bg-primary text-primary-foreground"
      case "open":
        return "bg-chart-3 text-white"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* Full-screen AR Navigation Viewer */}
      <FullScreenARViewer
        isOpen={isARActive}
        onClose={closeARViewer}
        title="AR Venue Navigation"
        statusText={
          hasArrived
            ? "Destination Reached!"
            : navigationActive
            ? `${Math.round(currentDistance)}m to destination`
            : `${venueLocations.length} Locations Found`
        }
      >
        <div className="relative w-full h-full">
          {!navigationActive && !hasArrived ? (
            /* Location markers floating in AR */
            <>
              {venueLocations.map((location, index) => {
                const Icon = location.icon
                // Calculate AR marker position based on device orientation
                const orientationOffset = (deviceOrientation.gamma / 90) * 20
                const compassOffset = (compassHeading / 360) * 30

                return (
                  <div
                    key={location.id}
                    className="absolute ar-marker booth-hologram rounded-2xl p-5 text-center cursor-pointer hover:scale-110 transition-all duration-300 border-3 border-[#91e400] shadow-2xl ar-depth-shadow"
                    style={{
                      left: `${((location.x / 800) * 100) + orientationOffset}%`,
                      top: `${((location.y / 600) * 100) - compassOffset}%`,
                      transform: `translate(-50%, -50%) scale(${1 + Math.abs(orientationOffset) / 100})`,
                      animationDelay: `${index * 0.5}s`,
                      opacity: 0.9 + (Math.abs(orientationOffset) / 100),
                    }}
                    onClick={() => startNavigation(location.id)}
                  >
                    {/* Corner indicators */}
                    <div className="corner-indicator top-left"></div>
                    <div className="corner-indicator top-right"></div>
                    <div className="corner-indicator bottom-left"></div>
                    <div className="corner-indicator bottom-right"></div>

                    {/* Icon with glow */}
                    <div className="treasure-glow mb-3">
                      <Icon className="w-10 h-10 text-white mx-auto drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
                    </div>

                    <p className="text-base text-white font-bold mb-2">{location.name}</p>

                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Badge className="bg-[#91e400] text-[#003e67] text-xs font-bold px-3 py-1">
                        📍 {location.distance}m
                      </Badge>
                      <Badge className="bg-white/20 text-white text-xs font-bold px-3 py-1 border border-white/30">
                        {location.direction}
                      </Badge>
                    </div>

                    <p className="text-xs text-white/90 mb-2 line-clamp-2">{location.description}</p>
                    <Badge className={`${getStatusColor(location.status)} text-xs font-bold px-3 py-1`}>
                      {location.status === "live" ? "🔴 " : location.status === "upcoming" ? "📅 " : "✅ "}
                      {location.status.toUpperCase()}
                    </Badge>

                    {/* Holographic shimmer */}
                    <div className="absolute inset-0 hologram-effect opacity-30 pointer-events-none rounded-2xl"></div>
                  </div>
                )
              })}

              {/* Compass overlay */}
              <div className="absolute bottom-8 right-8">
                <div className="bg-black/70 backdrop-blur-md rounded-full p-4 border-2 border-white/30">
                  <Compass className="w-12 h-12 text-white" style={{ transform: `rotate(${compassHeading}deg)` }} />
                  <p className="text-white text-xs text-center mt-2 font-bold">
                    {compassHeading}° {getCompassDirection(compassHeading)}
                  </p>
                </div>
              </div>
            </>
          ) : navigationActive && selectedLocationData && !hasArrived ? (
            /* Active navigation state - ENHANCED */
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center relative">
                {/* Animated navigation arrow with glow */}
                <div className="mb-8 relative">
                  {/* Pulsing background rings */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-40 h-40 border-4 border-[#91e400]/40 rounded-full animate-ping"></div>
                    <div className="w-48 h-48 border-2 border-[#0099fe]/30 rounded-full animate-ping absolute" style={{animationDelay: '0.5s'}}></div>
                  </div>

                  {/* Central arrow with 3D effect */}
                  <div className="relative z-10 ar-marker">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#0099fe] to-[#003e67] rounded-full flex items-center justify-center shadow-2xl border-4 border-[#91e400]">
                      <ArrowUp className="w-16 h-16 text-white drop-shadow-[0_0_30px_rgba(145,228,0,0.9)] animate-bounce" />
                    </div>
                  </div>

                  <p className="text-white font-bold text-3xl mt-6 drop-shadow-lg">Walk Forward</p>

                  {/* Distance indicator with holographic effect */}
                  <div className="mt-6 booth-hologram px-8 py-4 rounded-2xl inline-block border-4 border-[#91e400] shadow-2xl relative overflow-hidden">
                    <div className="relative z-10">
                      <p className="text-white text-3xl font-bold mb-1">
                        {Math.round(currentDistance)}m
                      </p>
                      <p className="text-[#91e400] text-base font-semibold">
                        to {selectedLocationData.name}
                      </p>
                    </div>
                    {/* Animated progress bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#91e400]/30">
                      <div
                        className="h-full bg-[#91e400] transition-all duration-300"
                        style={{
                          width: `${Math.max(0, 100 - (currentDistance / selectedLocationData.distance) * 100)}%`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Session info card */}
                <div className="mt-8 bg-gradient-to-br from-[#0099fe]/90 to-[#003e67]/90 backdrop-blur-md rounded-2xl p-6 inline-block border-2 border-[#91e400]/50 max-w-sm">
                  <div className="flex items-start gap-4">
                    <div className="treasure-glow">
                      <MapPin className="w-8 h-8 text-[#91e400]" />
                    </div>
                    <div className="text-left">
                      <p className="text-white text-lg font-bold mb-1">{selectedLocationData.description}</p>
                      <p className="text-[#91e400] text-sm font-semibold">{selectedLocationData.time}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : hasArrived && selectedLocationData ? (
            /* Arrival celebration - ENHANCED */
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-gradient-to-br from-[#91e400]/95 to-[#7ac100]/95 backdrop-blur-md rounded-3xl p-10 text-center border-4 border-[#91e400] shadow-2xl max-w-lg mx-4 relative overflow-hidden success-celebration">
                {/* Particle celebration burst */}
                <div className="particle-container">
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 360) / 24
                    const distance = 120 + Math.random() * 40
                    return (
                      <div
                        key={i}
                        className="particle"
                        style={{
                          left: '50%',
                          top: '30%',
                          width: `${6 + Math.random() * 6}px`,
                          height: `${6 + Math.random() * 6}px`,
                          '--tx': `${Math.cos((angle * Math.PI) / 180) * distance}px`,
                          '--ty': `${Math.sin((angle * Math.PI) / 180) * distance}px`,
                          animationDelay: `${i * 0.04}s`,
                        } as React.CSSProperties}
                      ></div>
                    )
                  })}
                </div>

                {/* Success icon */}
                <div className="relative z-10">
                  <div className="success-celebration mb-6">
                    <div className="w-28 h-28 mx-auto bg-white rounded-full flex items-center justify-center shadow-2xl">
                      <CheckCircle className="w-20 h-20 text-[#91e400] drop-shadow-[0_0_20px_rgba(145,228,0,0.6)]" />
                    </div>
                  </div>

                  <h3 className="text-white text-4xl font-bold mb-3 drop-shadow-lg">🎯 Destination Reached!</h3>
                  <p className="text-white/90 text-xl mb-6 font-semibold">You have successfully arrived at</p>

                  {/* Destination card */}
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6 border-2 border-white/30 relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="treasure-glow mb-3">
                        {selectedLocationData.icon && (
                          <selectedLocationData.icon className="w-16 h-16 mx-auto text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]" />
                        )}
                      </div>
                      <p className="text-white text-3xl font-bold mb-3">{selectedLocationData.name}</p>
                      <p className="text-white/90 text-base mb-2">{selectedLocationData.description}</p>
                      <div className="inline-block bg-white/20 rounded-full px-4 py-2 border border-white/30">
                        <p className="text-white text-sm font-bold">{selectedLocationData.time}</p>
                      </div>
                    </div>

                    {/* Holographic overlay */}
                    <div className="absolute inset-0 hologram-effect opacity-30 pointer-events-none"></div>
                  </div>

                  <Button
                    className="w-full bg-white text-[#91e400] hover:bg-white/90 font-bold text-lg py-6 rounded-2xl shadow-xl"
                    onClick={closeARViewer}
                  >
                    ✓ Close Navigation
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </FullScreenARViewer>

      <Card className="bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30">
        <CardHeader className="text-center">
          <div className="inline-block p-3 rounded-full bg-primary/30 mb-4 ar-glow mx-auto">
            <Camera className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">AR Venue Navigation</CardTitle>
          <CardDescription>Experience 3D wayfinding with floating markers and step-by-step guidance</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <Alert>
            <MapPin className="h-4 w-4" />
            <AlertDescription>
              Select a location below, then tap "Start AR Navigation" to see floating markers in full-screen AR mode
            </AlertDescription>
          </Alert>

          <Button
            size="lg"
            className="ar-glow"
            onClick={() => setIsARActive(true)}
          >
            <Camera className="w-5 h-5 mr-2" />
            Launch AR Navigation
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {venueLocations.map((location) => {
          const Icon = location.icon
          return (
            <Card
              key={location.id}
              className={`cursor-pointer transition-all hover:scale-105 ${
                selectedLocation === location.id ? "ring-2 ring-primary bg-primary/5" : ""
              }`}
              onClick={() => setSelectedLocation(location.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/20">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{location.name}</CardTitle>
                      <CardDescription className="text-sm">
                        {location.distance}m • {location.direction}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className={getStatusColor(location.status)}>{location.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">{location.description}</p>
                <p className="text-xs text-muted-foreground">{location.time}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {selectedLocationData && (
        <Card className="bg-primary/10 border-primary/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="w-5 h-5 text-primary" />
              AR Navigation to {selectedLocationData.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
                <div className="p-3 rounded-full bg-primary/20 ar-glow">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Step-by-step AR guidance</h3>
                  <p className="text-sm text-muted-foreground">
                    See floating markers and arrows in full-screen AR
                  </p>
                </div>
                <Badge variant="secondary">{selectedLocationData.distance}m</Badge>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-3 bg-card rounded-lg">
                  <p className="text-2xl font-bold text-primary">1</p>
                  <p className="text-xs text-muted-foreground">See AR markers</p>
                </div>
                <div className="p-3 bg-card rounded-lg">
                  <p className="text-2xl font-bold text-primary">2</p>
                  <p className="text-xs text-muted-foreground">Follow arrows</p>
                </div>
                <div className="p-3 bg-card rounded-lg">
                  <p className="text-2xl font-bold text-primary">3</p>
                  <p className="text-xs text-muted-foreground">Arrive!</p>
                </div>
              </div>

              <Button
                className="w-full ar-glow"
                onClick={() => startNavigation(selectedLocationData.id)}
              >
                <Navigation className="w-4 h-4 mr-2" />
                Start AR Navigation
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

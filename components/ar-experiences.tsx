"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FullScreenARViewer } from "@/components/full-screen-ar-viewer"
import {
  Camera,
  Leaf,
  Building,
  Gift,
  Trophy,
  Lightbulb,
  Wifi,
  Globe,
  Sparkles,
  Target,
  Heart,
  TreePine,
  CheckCircle,
  Zap,
  MapPin,
} from "lucide-react"

const sponsorBooths = [
  {
    id: 1,
    name: "TechCorp 5G Solutions",
    category: "5G Infrastructure",
    booth: "A12",
    arExperience: "5G Network Hologram",
    description: "Interactive 5G network topology with real-time data visualization",
    prizes: ["5G Development Kit", "Tech Consultation", "Premium Swag"],
    isActive: true,
  },
  {
    id: 2,
    name: "Future Networks Ltd",
    category: "IoT Solutions",
    booth: "B08",
    arExperience: "IoT Smart City Demo",
    description: "Immersive smart city simulation with connected devices",
    prizes: ["IoT Starter Kit", "City Planning Session", "Innovation Award"],
    isActive: true,
  },
  {
    id: 3,
    name: "Quantum Communications",
    category: "Quantum Tech",
    booth: "C15",
    arExperience: "Quantum Entanglement Viz",
    description: "Mind-bending quantum communication principles in AR",
    prizes: ["Quantum Computing Book", "Lab Tour", "Research Collaboration"],
    isActive: true,
  },
]

const treasureHuntItems = [
  {
    id: 1,
    name: "5G Tower Beacon",
    icon: Trophy,
    location: "Near Main Hall",
    hint: "Look for the tallest structure in the venue",
    found: false,
    reward: "5G Trivia Badge",
    points: 10,
  },
  {
    id: 2,
    name: "Innovation Crystal",
    icon: Zap,
    location: "Innovation Lab",
    hint: "Where the future is being built today",
    found: false,
    reward: "Innovation Pioneer Badge",
    points: 15,
  },
  {
    id: 3,
    name: "Network Node",
    icon: Wifi,
    location: "Networking Lounge",
    hint: "Where connections are made",
    found: false,
    reward: "Network Master Badge",
    points: 20,
  },
  {
    id: 4,
    name: "Sustainability Orb",
    icon: Leaf,
    location: "Green Tech Pavilion",
    hint: "Follow the path of environmental consciousness",
    found: false,
    reward: "Eco Warrior Badge",
    points: 25,
  },
]

const thematicExperiences = [
  {
    id: 1,
    title: "Innovation Wall",
    icon: Lightbulb,
    description: "Virtual AR wall for sharing digital insights and ideas",
    contributions: 47,
    type: "collaborative",
    status: "active",
  },
  {
    id: 2,
    title: "Sustainability Tracker",
    icon: Leaf,
    description: "AR dashboard showing GKLS's environmental impact",
    metrics: { carbonSaved: "2.3 tons", travelReduced: "45%", paperSaved: "1,200 sheets" },
    type: "informational",
    status: "active",
  },
  {
    id: 3,
    title: "6G Experience Zone",
    icon: Wifi,
    description: "3D visualizations of future connectivity scenarios",
    scenarios: ["Smart Cities", "Healthcare", "Space Tech", "Autonomous Vehicles"],
    type: "educational",
    status: "active",
  },
]

export function ARExperiences() {
  const [selectedBooth, setSelectedBooth] = useState<any>(null)
  const [isARActive, setIsARActive] = useState(false)
  const [selectedTreasure, setSelectedTreasure] = useState<any>(null)
  const [treasureProgress, setTreasureProgress] = useState(0)
  const [selectedExperience, setSelectedExperience] = useState<any>(null)
  const [innovationIdea, setInnovationIdea] = useState("")
  const [scanProgress, setScanProgress] = useState(0)
  const [contentDetected, setContentDetected] = useState(false)
  const [arMode, setArMode] = useState<"sponsor" | "treasure" | "thematic">("sponsor")
  const [foundItems, setFoundItems] = useState<Set<number>>(new Set())

  const handleScanBooth = (booth: any) => {
    setSelectedBooth(booth)
    setArMode("sponsor")
    setIsARActive(true)
    setContentDetected(false)
    setScanProgress(0)
  }

  const handleTreasureHunt = (item: any) => {
    setSelectedTreasure(item)
    setArMode("treasure")
    setIsARActive(true)
    setContentDetected(false)
    setScanProgress(0)
  }

  const handleThematicExperience = (experience: any) => {
    setSelectedExperience(experience)
    setArMode("thematic")
    setIsARActive(true)
    setContentDetected(false)
    setScanProgress(0)
  }

  const closeARViewer = () => {
    setIsARActive(false)
    setContentDetected(false)
    setScanProgress(0)
  }

  const handleTreasureFound = () => {
    if (selectedTreasure) {
      setFoundItems(prev => new Set(prev).add(selectedTreasure.id))
      setTreasureProgress(foundItems.size + 1)
    }
  }

  const submitInnovationIdea = () => {
    if (innovationIdea.trim()) {
      setInnovationIdea("")
    }
  }

  // Auto-detect content after 3 seconds
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isARActive && !contentDetected) {
      interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            setContentDetected(true)
            if (arMode === "treasure") {
              handleTreasureFound()
            }
            return 100
          }
          return prev + 5
        })
      }, 150)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isARActive, contentDetected])

  const getModeTitle = () => {
    switch (arMode) {
      case "sponsor":
        return "AR Sponsor Experience"
      case "treasure":
        return "AR Treasure Hunt"
      case "thematic":
        return "AR Thematic Experience"
      default:
        return "AR Experience Mode"
    }
  }

  return (
    <div className="space-y-6">
      {/* Full-screen AR Viewer */}
      <FullScreenARViewer
        isOpen={isARActive}
        onClose={closeARViewer}
        title={getModeTitle()}
        statusText={contentDetected ? "Content Detected" : `Scanning... ${scanProgress}%`}
      >
        {!contentDetected ? (
          /* Scanning state - ENHANCED */
          <div className="relative">
            <div className="w-80 h-60 border-4 border-[#91e400] rounded-2xl relative ar-depth-shadow bg-black/20 backdrop-blur-sm overflow-hidden">
              {/* Animated corner indicators */}
              <div className="corner-indicator top-left"></div>
              <div className="corner-indicator top-right"></div>
              <div className="corner-indicator bottom-left"></div>
              <div className="corner-indicator bottom-right"></div>

              {/* Laser scanning effect */}
              <div className="laser-scanner" style={{ top: `${scanProgress}%` }}></div>

              {/* Holographic grid overlay */}
              <div className="absolute inset-0 opacity-30">
                <div className="w-full h-full" style={{
                  backgroundImage: `
                    linear-gradient(rgba(0, 153, 254, 0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 153, 254, 0.3) 1px, transparent 1px)
                  `,
                  backgroundSize: '30px 30px'
                }}></div>
              </div>

              {/* AR Scan Progress Bar */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="ar-scan-progress" style={{ '--progress': scanProgress / 100 } as React.CSSProperties}></div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center bg-gradient-to-br from-[#0099fe]/90 to-[#003e67]/90 backdrop-blur-md rounded-2xl p-6 border-2 border-[#91e400]/50 ar-glitch">
                  <div className="ar-marker">
                    <Sparkles className="w-16 h-16 text-[#91e400] mx-auto mb-3 treasure-glow" />
                  </div>
                  <p className="text-white font-bold text-lg mb-1">Scanning AR Space</p>
                  <p className="text-[#91e400] font-semibold mb-2">
                    {arMode === "sponsor" ? "Detecting Booth Marker" : arMode === "treasure" ? "Searching for Treasure" : "Finding Experience"}
                  </p>
                  <div className="bg-white/20 rounded-full px-4 py-2 inline-block">
                    <p className="text-white font-bold text-2xl">{scanProgress}%</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-center text-white mt-6 text-base bg-gradient-to-r from-[#0099fe]/80 to-[#003e67]/80 backdrop-blur-md rounded-full px-6 py-3 font-semibold border-2 border-[#91e400]/30">
              📱 Point camera at {arMode === "sponsor" ? "sponsor booth marker" : arMode === "treasure" ? "venue location" : "thematic marker"}
            </p>
          </div>
        ) : (
          /* Content detected state */
          <div className="max-w-md mx-4">
            {/* Sponsor Booth Content */}
            {arMode === "sponsor" && selectedBooth && (
              <div className="bg-accent/95 backdrop-blur-md rounded-2xl p-6 ar-float border-2 border-accent shadow-2xl">
                <div className="text-center text-accent-foreground">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-400" />
                  <h3 className="text-xl font-bold mb-3">{selectedBooth.name} Detected!</h3>
                  <div className="bg-accent-foreground/10 rounded-lg p-3 mb-4">
                    <h4 className="text-lg font-semibold mb-2">{selectedBooth.arExperience}</h4>
                    <p className="text-sm text-accent-foreground/80">{selectedBooth.description}</p>
                  </div>

                  {/* AR Visualization based on booth type - ENHANCED */}
                  {selectedBooth.arExperience.includes("5G") && (
                    <div className="space-y-3 mb-4">
                      <div className="w-56 h-56 mx-auto booth-hologram rounded-2xl flex items-center justify-center relative overflow-hidden">
                        {/* Rotating 3D hologram effect */}
                        <div className="hologram-3d absolute inset-0 flex items-center justify-center">
                          <div className="w-24 h-24 bg-gradient-to-br from-[#0099fe] to-[#60d5f2] rounded-full blur-2xl animate-pulse absolute"></div>
                        </div>

                        {/* Pulsing rings */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-32 h-32 border-4 border-[#0099fe] rounded-full animate-ping opacity-40"></div>
                          <div className="w-40 h-40 border-2 border-[#91e400] rounded-full animate-ping opacity-30 absolute" style={{animationDelay: '0.5s'}}></div>
                          <div className="w-48 h-48 border border-[#60d5f2] rounded-full animate-ping opacity-20 absolute" style={{animationDelay: '1s'}}></div>
                        </div>

                        {/* Central 5G tower icon */}
                        <div className="relative z-10 ar-marker">
                          <Wifi className="w-16 h-16 text-white drop-shadow-[0_0_20px_rgba(0,153,254,0.9)]" />
                        </div>

                        {/* Particle effects */}
                        <div className="particle-container">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <div
                              key={i}
                              className="particle"
                              style={{
                                left: '50%',
                                top: '50%',
                                '--tx': `${Math.cos((i * 30 * Math.PI) / 180) * 100}px`,
                                '--ty': `${Math.sin((i * 30 * Math.PI) / 180) * 100}px`,
                                animationDelay: `${i * 0.1}s`,
                              } as React.CSSProperties}
                            ></div>
                          ))}
                        </div>

                        {/* Holographic grid */}
                        <div className="absolute inset-0 hologram-effect opacity-50"></div>
                      </div>
                      <p className="text-sm font-bold text-white bg-[#0099fe]/80 px-4 py-2 rounded-full inline-block">
                        ⚡ 5G Network Hologram Active
                      </p>
                    </div>
                  )}

                  {selectedBooth.arExperience.includes("IoT") && (
                    <div className="space-y-3 mb-4">
                      <div className="w-56 h-56 mx-auto booth-hologram rounded-2xl flex items-center justify-center p-6 relative overflow-hidden">
                        {/* IoT Network connections */}
                        <div className="absolute inset-0">
                          <svg className="w-full h-full" viewBox="0 0 200 200">
                            {Array.from({ length: 9 }).map((_, i) => {
                              const x = (i % 3) * 70 + 35
                              const y = Math.floor(i / 3) * 70 + 35
                              return (
                                <g key={i}>
                                  {/* Connection lines */}
                                  {i < 8 && (
                                    <>
                                      <line
                                        x1={x}
                                        y1={y}
                                        x2={(i + 1) % 3 * 70 + 35}
                                        y2={Math.floor((i + 1) / 3) * 70 + 35}
                                        stroke="#91e400"
                                        strokeWidth="2"
                                        opacity="0.4"
                                        className="animate-pulse"
                                        style={{ animationDelay: `${i * 0.1}s` }}
                                      />
                                    </>
                                  )}
                                  {/* IoT nodes */}
                                  <circle
                                    cx={x}
                                    cy={y}
                                    r="8"
                                    fill="#91e400"
                                    className="animate-pulse"
                                    style={{ animationDelay: `${i * 0.1}s` }}
                                  />
                                  <circle
                                    cx={x}
                                    cy={y}
                                    r="12"
                                    fill="none"
                                    stroke="#91e400"
                                    strokeWidth="2"
                                    opacity="0.3"
                                    className="animate-ping"
                                    style={{ animationDelay: `${i * 0.1}s` }}
                                  />
                                </g>
                              )
                            })}
                          </svg>
                        </div>

                        {/* Holographic overlay */}
                        <div className="absolute inset-0 hologram-effect opacity-40"></div>
                      </div>
                      <p className="text-sm font-bold text-white bg-[#91e400]/80 px-4 py-2 rounded-full inline-block">
                        🌐 Smart City IoT Network Active
                      </p>
                    </div>
                  )}

                  {selectedBooth.arExperience.includes("Quantum") && (
                    <div className="space-y-3 mb-4">
                      <div className="w-56 h-56 mx-auto booth-hologram rounded-2xl flex items-center justify-center relative overflow-hidden">
                        {/* Quantum entangled particles */}
                        <div className="hologram-3d absolute inset-0 flex items-center justify-center">
                          {/* Left particle */}
                          <div className="absolute left-16 top-1/2 transform -translate-y-1/2">
                            <div className="w-16 h-16 bg-gradient-to-br from-[#60d5f2] to-[#0099fe] rounded-full animate-pulse"></div>
                            <div className="absolute inset-0 w-16 h-16 border-4 border-[#60d5f2] rounded-full animate-ping"></div>
                          </div>

                          {/* Right particle */}
                          <div className="absolute right-16 top-1/2 transform -translate-y-1/2">
                            <div className="w-16 h-16 bg-gradient-to-br from-[#0099fe] to-[#60d5f2] rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                            <div className="absolute inset-0 w-16 h-16 border-4 border-[#0099fe] rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
                          </div>

                          {/* Entanglement connection */}
                          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
                            <path
                              d="M 60 100 Q 100 70, 140 100"
                              stroke="#91e400"
                              strokeWidth="3"
                              fill="none"
                              className="animate-pulse"
                              opacity="0.8"
                            />
                            <path
                              d="M 60 100 Q 100 130, 140 100"
                              stroke="#91e400"
                              strokeWidth="3"
                              fill="none"
                              className="animate-pulse"
                              opacity="0.8"
                              style={{animationDelay: '0.5s'}}
                            />
                          </svg>

                          {/* Orbiting rings */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-40 h-40 border-2 border-[#60d5f2]/40 rounded-full animate-ping"></div>
                            <div className="w-48 h-48 border border-[#0099fe]/30 rounded-full animate-ping absolute" style={{animationDelay: '0.7s'}}></div>
                          </div>
                        </div>

                        {/* Holographic overlay */}
                        <div className="absolute inset-0 hologram-effect opacity-50"></div>
                      </div>
                      <p className="text-sm font-bold text-white bg-[#60d5f2]/80 px-4 py-2 rounded-full inline-block">
                        ⚛️ Quantum Entanglement Active
                      </p>
                    </div>
                  )}

                  {/* Prizes */}
                  <div className="bg-accent-foreground/10 rounded-lg p-3 mb-4">
                    <p className="text-xs font-semibold mb-2">Available Prizes:</p>
                    <div className="space-y-1">
                      {selectedBooth.prizes.map((prize: string, i: number) => (
                        <div key={i} className="flex items-center gap-2">
                          <Gift className="w-3 h-3 text-accent-foreground" />
                          <span className="text-xs">{prize}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full" variant="secondary">
                    Collect Booth Token
                  </Button>
                </div>
              </div>
            )}

            {/* Treasure Hunt Content - ENHANCED */}
            {arMode === "treasure" && selectedTreasure && (
              <div className="bg-gradient-to-br from-[#91e400]/95 to-[#7ac100]/95 backdrop-blur-md rounded-3xl p-8 border-4 border-[#91e400] shadow-2xl relative overflow-hidden success-celebration">
                {/* Particle burst celebration */}
                <div className="particle-container">
                  {Array.from({ length: 30 }).map((_, i) => {
                    const angle = (i * 360) / 30
                    const distance = 150 + Math.random() * 50
                    return (
                      <div
                        key={i}
                        className="particle"
                        style={{
                          left: '50%',
                          top: '50%',
                          width: `${8 + Math.random() * 8}px`,
                          height: `${8 + Math.random() * 8}px`,
                          '--tx': `${Math.cos((angle * Math.PI) / 180) * distance}px`,
                          '--ty': `${Math.sin((angle * Math.PI) / 180) * distance}px`,
                          animationDelay: `${i * 0.03}s`,
                          animationDuration: `${1 + Math.random() * 0.5}s`,
                        } as React.CSSProperties}
                      ></div>
                    )
                  })}
                </div>

                {/* Success checkmark */}
                <div className="text-center text-[#003e67] relative z-10">
                  <div className="success-celebration mb-4">
                    <CheckCircle className="w-20 h-20 mx-auto text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]" />
                  </div>

                  <h3 className="text-3xl font-bold mb-4 text-white drop-shadow-lg">🎉 Treasure Discovered!</h3>

                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6 border-2 border-white/30 relative overflow-hidden">
                    {/* Treasure icon with glow */}
                    <div className="treasure-glow ar-marker mb-4">
                      {selectedTreasure.icon && (
                        <selectedTreasure.icon className="w-24 h-24 mx-auto text-white drop-shadow-[0_0_40px_rgba(255,255,255,1)]" />
                      )}
                    </div>

                    <h4 className="text-3xl font-bold mb-3 text-white">{selectedTreasure.name}</h4>
                    <div className="flex items-center justify-center gap-2 text-white/90">
                      <MapPin className="w-4 h-4" />
                      <p className="text-base">{selectedTreasure.location}</p>
                    </div>

                    {/* Holographic shimmer */}
                    <div className="absolute inset-0 hologram-effect opacity-30 pointer-events-none"></div>
                  </div>

                  {/* Reward animation with trophy */}
                  <div className="space-y-4 mb-6">
                    <div className="w-40 h-40 mx-auto relative">
                      {/* Pulsing rings */}
                      <div className="absolute inset-0 bg-white/20 rounded-full animate-ping"></div>
                      <div className="absolute inset-0 border-4 border-white/40 rounded-full animate-ping" style={{animationDelay: '0.3s'}}></div>
                      <div className="absolute inset-0 border-2 border-white/30 rounded-full animate-ping" style={{animationDelay: '0.6s'}}></div>

                      {/* Trophy with glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-2xl hologram-3d">
                        <Trophy className="w-20 h-20 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.9)]" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Badge className="text-2xl px-8 py-4 bg-white text-[#91e400] font-bold shadow-xl">
                        +{selectedTreasure.points} Points
                      </Badge>
                      <p className="text-lg font-bold text-white bg-[#003e67]/80 px-6 py-2 rounded-full inline-block">
                        🏆 {selectedTreasure.reward}
                      </p>
                    </div>
                  </div>

                  <Button className="w-full bg-white text-[#91e400] hover:bg-white/90 text-lg font-bold py-6 rounded-2xl shadow-xl" size="lg">
                    Continue Treasure Hunt →
                  </Button>
                </div>
              </div>
            )}

            {/* Thematic Experience Content */}
            {arMode === "thematic" && selectedExperience && (
              <div className="bg-primary/95 backdrop-blur-md rounded-2xl p-6 ar-float border-2 border-primary shadow-2xl">
                <div className="text-center text-primary-foreground">
                  {selectedExperience.icon && <selectedExperience.icon className="w-16 h-16 mx-auto mb-4" />}
                  <h3 className="text-xl font-bold mb-3">{selectedExperience.title}</h3>
                  <div className="bg-primary-foreground/10 rounded-lg p-3 mb-4">
                    <p className="text-sm">{selectedExperience.description}</p>
                  </div>

                  {selectedExperience.type === "collaborative" && (
                    <div className="space-y-3 mb-4">
                      <div className="text-center p-4 bg-primary-foreground/10 rounded-lg">
                        <div className="text-4xl font-bold text-yellow-400">{selectedExperience.contributions}</div>
                        <p className="text-xs mt-1">Community Contributions</p>
                      </div>
                    </div>
                  )}

                  {selectedExperience.type === "informational" && selectedExperience.metrics && (
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="bg-primary-foreground/10 rounded-lg p-3">
                        <TreePine className="w-8 h-8 mx-auto mb-1 text-green-400" />
                        <div className="font-bold">{selectedExperience.metrics.carbonSaved}</div>
                        <p className="text-xs">CO₂ Saved</p>
                      </div>
                      <div className="bg-primary-foreground/10 rounded-lg p-3">
                        <Globe className="w-8 h-8 mx-auto mb-1 text-blue-400" />
                        <div className="font-bold">{selectedExperience.metrics.travelReduced}</div>
                        <p className="text-xs">Travel Cut</p>
                      </div>
                    </div>
                  )}

                  {selectedExperience.type === "educational" && selectedExperience.scenarios && (
                    <div className="space-y-2 mb-4">
                      {selectedExperience.scenarios.slice(0, 4).map((scenario: string) => (
                        <div key={scenario} className="bg-primary-foreground/10 rounded-lg p-2">
                          <p className="text-xs font-medium">{scenario}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <Button className="w-full" variant="secondary">
                    Interact with Experience
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </FullScreenARViewer>

      <Tabs defaultValue="sponsors" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="sponsors">Sponsors</TabsTrigger>
          <TabsTrigger value="treasure">Treasure Hunt</TabsTrigger>
          <TabsTrigger value="thematic">Experiences</TabsTrigger>
        </TabsList>

        <TabsContent value="sponsors" className="space-y-6">
          {/* Sponsor AR Scanner */}
          <Card className="bg-gradient-to-r from-accent/20 to-chart-4/20 border-accent/30">
            <CardHeader className="text-center">
              <div className="inline-block p-3 rounded-full bg-accent/30 mb-4 ar-glow mx-auto">
                <Building className="w-8 h-8 text-accent" />
              </div>
              <CardTitle className="text-2xl">AR Sponsor Experiences</CardTitle>
              <CardDescription>
                Scan sponsor booth markers to unlock exclusive AR demos, holograms, and interactive experiences
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Sponsor Booths */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sponsorBooths.map((booth) => (
              <Card
                key={booth.id}
                className={`hover:shadow-lg transition-all hover:scale-105 cursor-pointer ${
                  !booth.isActive ? "opacity-60" : ""
                }`}
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant={booth.isActive ? "default" : "secondary"}>
                      {booth.isActive ? "Active" : "Coming Soon"}
                    </Badge>
                    <Badge variant="outline">Booth {booth.booth}</Badge>
                  </div>
                  <CardTitle className="text-lg">{booth.name}</CardTitle>
                  <CardDescription>{booth.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-1">AR Experience:</h4>
                      <p className="text-sm text-muted-foreground">{booth.arExperience}</p>
                      <p className="text-xs text-muted-foreground mt-1">{booth.description}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-2">Available Prizes:</h4>
                      <div className="space-y-1">
                        {booth.prizes.map((prize, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Gift className="w-3 h-3 text-accent" />
                            <span className="text-xs">{prize}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full ar-glow" disabled={!booth.isActive} onClick={() => handleScanBooth(booth)}>
                      <Camera className="w-4 h-4 mr-2" />
                      {booth.isActive ? "Scan AR Experience" : "Coming Soon"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="treasure" className="space-y-6">
          {/* Treasure Hunt Progress */}
          <Card className="bg-gradient-to-r from-chart-4/20 to-accent/20 border-chart-4/30">
            <CardHeader className="text-center">
              <div className="inline-block p-3 rounded-full bg-chart-4/30 mb-4 ar-glow mx-auto">
                <Target className="w-8 h-8 text-chart-4" />
              </div>
              <CardTitle className="text-2xl">AR Treasure Hunt</CardTitle>
              <CardDescription>Find hidden AR objects around the venue to unlock exclusive rewards</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-chart-4 mb-2">
                    {foundItems.size}/{treasureHuntItems.length}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">Items Found</p>
                  <Progress value={(foundItems.size / treasureHuntItems.length) * 100} className="h-3" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {treasureHuntItems.map((item) => {
                    const isFound = foundItems.has(item.id)
                    const Icon = item.icon
                    return (
                      <Card key={item.id} className={`${isFound ? "bg-accent/10 border-accent/30" : ""}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Icon className={`w-5 h-5 ${isFound ? "text-accent" : "text-muted-foreground"}`} />
                              <h3 className="font-semibold">{item.name}</h3>
                            </div>
                            <Badge variant={isFound ? "default" : "outline"}>{isFound ? "Found" : "Hidden"}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{item.hint}</p>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-muted-foreground">{item.location}</span>
                            <div className="flex items-center gap-1">
                              <Trophy className="w-3 h-3 text-accent" />
                              <span className="text-xs">{item.points} pts</span>
                            </div>
                          </div>
                          {isFound && (
                            <Badge variant="secondary" className="text-xs">
                              {item.reward}
                            </Badge>
                          )}
                          {!isFound && (
                            <Button className="w-full mt-2 ar-glow" size="sm" onClick={() => handleTreasureHunt(item)}>
                              <Camera className="w-3 h-3 mr-1" />
                              Start Hunt
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="thematic" className="space-y-6">
          {/* Thematic AR Experiences */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {thematicExperiences.map((experience) => {
              const Icon = experience.icon
              return (
                <Card
                  key={experience.id}
                  className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer"
                >
                  <CardHeader className="text-center">
                    <div className="inline-block p-3 rounded-full bg-primary/20 mb-3 ar-glow mx-auto">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{experience.title}</CardTitle>
                    <CardDescription>{experience.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {experience.type === "collaborative" && (
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">{experience.contributions}</div>
                          <p className="text-xs text-muted-foreground">Community Contributions</p>
                        </div>
                      )}

                      {experience.type === "informational" && experience.metrics && (
                        <div className="grid grid-cols-1 gap-2 text-center">
                          <div className="p-2 bg-accent/10 rounded-lg">
                            <div className="font-semibold text-accent">{experience.metrics.carbonSaved}</div>
                            <div className="text-xs text-muted-foreground">CO₂ Saved</div>
                          </div>
                          <div className="p-2 bg-chart-3/10 rounded-lg">
                            <div className="font-semibold text-chart-3">{experience.metrics.travelReduced}</div>
                            <div className="text-xs text-muted-foreground">Travel Reduced</div>
                          </div>
                        </div>
                      )}

                      {experience.type === "educational" && experience.scenarios && (
                        <div className="space-y-1">
                          {experience.scenarios.slice(0, 2).map((scenario) => (
                            <Badge key={scenario} variant="outline" className="text-xs mr-1">
                              {scenario}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <Button className="w-full ar-glow" onClick={() => handleThematicExperience(experience)}>
                        <Camera className="w-4 h-4 mr-2" />
                        Launch AR Experience
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Innovation Wall Interface */}
          {selectedExperience?.id === 1 && (
            <Card className="bg-primary/10 border-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  Innovation Wall - Share Your Ideas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Share your innovative idea or insight..."
                      value={innovationIdea}
                      onChange={(e) => setInnovationIdea(e.target.value)}
                      className="flex-1 px-3 py-2 border border-border rounded-lg bg-background"
                    />
                    <Button onClick={submitInnovationIdea} disabled={!innovationIdea.trim()}>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Add to Wall
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      "6G will revolutionize remote surgery capabilities",
                      "AR glasses could replace smartphones by 2030",
                      "Quantum networking will secure global communications",
                      "Edge computing brings AI to every device",
                    ].map((idea, index) => (
                      <div key={index} className="p-3 bg-card rounded-lg border border-border">
                        <p className="text-sm">{idea}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Heart className="w-3 h-3 text-accent" />
                          <span className="text-xs text-muted-foreground">{Math.floor(Math.random() * 20) + 5}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sustainability Dashboard */}
          {selectedExperience?.id === 2 && (
            <Card className="bg-chart-3/10 border-chart-3/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-chart-3" />
                  GKLS 2025 Sustainability Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-card rounded-lg">
                    <TreePine className="w-12 h-12 text-chart-3 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-chart-3">2.3 tons</div>
                    <p className="text-sm text-muted-foreground">CO₂ Emissions Saved</p>
                    <p className="text-xs text-muted-foreground mt-1">Through hybrid attendance</p>
                  </div>
                  <div className="text-center p-4 bg-card rounded-lg">
                    <Globe className="w-12 h-12 text-chart-3 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-chart-3">45%</div>
                    <p className="text-sm text-muted-foreground">Travel Reduction</p>
                    <p className="text-xs text-muted-foreground mt-1">Remote participation</p>
                  </div>
                  <div className="text-center p-4 bg-card rounded-lg">
                    <Leaf className="w-12 h-12 text-chart-3 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-chart-3">1,200</div>
                    <p className="text-sm text-muted-foreground">Sheets Saved</p>
                    <p className="text-xs text-muted-foreground mt-1">Digital-first approach</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

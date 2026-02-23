"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FullScreenARViewer } from "@/components/full-screen-ar-viewer"
import {
  Camera,
  Users,
  Trophy,
  Zap,
  QrCode,
  Linkedin,
  MessageCircle,
  UserPlus,
  Star,
  Gift,
  Scan,
  AlertCircle,
  Sparkles,
  CheckCircle,
} from "lucide-react"

const nearbyDelegates = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    company: "TechCorp Industries",
    role: "Chief Technology Officer",
    interests: ["5G Networks", "IoT", "Edge Computing"],
    distance: "2m",
    linkedIn: "sarah-chen-cto",
    isConnected: false,
    avatar: "/professional-woman-diverse.png",
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    company: "Innovation Labs",
    role: "Senior Research Engineer",
    interests: ["AR/VR", "Telecommunications", "AI"],
    distance: "5m",
    linkedIn: "michael-rodriguez-eng",
    isConnected: true,
    avatar: "/professional-man.jpg",
  },
  {
    id: 3,
    name: "Lisa Zhang",
    company: "Future Networks Ltd",
    role: "Product Manager",
    interests: ["6G Research", "Network Optimization", "Smart Cities"],
    distance: "8m",
    linkedIn: "lisa-zhang-pm",
    isConnected: false,
    avatar: "/professional-asian-woman.png",
  },
]

const gamificationData = {
  tokens: 47,
  level: "AR Pioneer",
  nextLevel: "Network Master",
  progress: 75,
  achievements: [
    {
      id: 1,
      name: "First Connection",
      icon: UserPlus,
      unlocked: true,
      description: "Connected with your first delegate",
    },
    { id: 2, name: "Session Attendee", icon: Star, unlocked: true, description: "Attended 3 live sessions" },
    { id: 3, name: "AR Explorer", icon: Camera, unlocked: true, description: "Used AR navigation 5 times" },
    { id: 4, name: "Social Butterfly", icon: Users, unlocked: false, description: "Connect with 10 delegates" },
    { id: 5, name: "Tech Enthusiast", icon: Zap, unlocked: false, description: "Scan 5 research posters" },
  ],
  prizes: [
    { id: 1, name: "GKLS 2025 T-Shirt", tokens: 25, claimed: true },
    { id: 2, name: "Premium Coffee Voucher", tokens: 15, claimed: false },
    { id: 3, name: "VIP Networking Dinner", tokens: 100, claimed: false },
    { id: 4, name: "Tech Book Bundle", tokens: 50, claimed: false },
  ],
}

export function ARNetworking() {
  const [scannedDelegate, setScannedDelegate] = useState<any>(null)
  const [tokens, setTokens] = useState(gamificationData.tokens)
  const [isDetecting, setIsDetecting] = useState(false)
  const [detectionProgress, setDetectionProgress] = useState(0)
  const [isScanning, setIsScanning] = useState(false)
  const [contentDetected, setContentDetected] = useState(false)

  // Simulate automatic badge detection
  useEffect(() => {
    let detectionInterval: NodeJS.Timeout

    if (isScanning && !contentDetected) {
      setIsDetecting(true)
      detectionInterval = setInterval(() => {
        setDetectionProgress((prev) => {
          if (prev >= 100) {
            // Randomly detect a delegate after 4 seconds
            const randomDelegate = nearbyDelegates[Math.floor(Math.random() * nearbyDelegates.length)]
            handleScanDelegate(randomDelegate)
            setContentDetected(true)
            setIsDetecting(false)
            return 100
          }
          return prev + 5
        })
      }, 200)
    } else {
      setIsDetecting(false)
      if (!isScanning) {
        setDetectionProgress(0)
      }
    }

    return () => {
      if (detectionInterval) clearInterval(detectionInterval)
    }
  }, [isScanning, contentDetected])

  const handleScanDelegate = (delegate: any) => {
    setScannedDelegate(delegate)
    if (!delegate.isConnected) {
      setTokens((prev) => prev + 5)
    }
  }

  const handleConnect = (delegateId: number) => {
    setTokens((prev) => prev + 10)
    setScannedDelegate(null)
    setIsScanning(false)
    setContentDetected(false)
  }

  const handleStartScanning = () => {
    setIsScanning(true)
    setScannedDelegate(null)
    setContentDetected(false)
    setDetectionProgress(0)
  }

  const closeARViewer = () => {
    setIsScanning(false)
    setContentDetected(false)
    setDetectionProgress(0)
    setScannedDelegate(null)
  }

  const claimPrize = (prizeId: number, cost: number) => {
    if (tokens >= cost) {
      setTokens((prev) => prev - cost)
    }
  }

  return (
    <div className="space-y-6">
      {/* Full-screen AR Badge Scanner */}
      <FullScreenARViewer
        isOpen={isScanning}
        onClose={closeARViewer}
        title="AR Badge Scanner"
        statusText={contentDetected ? "Delegate Detected!" : `Scanning... ${detectionProgress}%`}
      >
        {!contentDetected ? (
          /* Scanning state */
          <div className="relative">
            <div className="w-80 h-52 border-2 border-primary rounded-xl relative">
              <div className="absolute -top-1 -left-1 w-10 h-10 border-t-4 border-l-4 border-primary rounded-tl-xl"></div>
              <div className="absolute -top-1 -right-1 w-10 h-10 border-t-4 border-r-4 border-primary rounded-tr-xl"></div>
              <div className="absolute -bottom-1 -left-1 w-10 h-10 border-b-4 border-l-4 border-primary rounded-bl-xl"></div>
              <div className="absolute -bottom-1 -right-1 w-10 h-10 border-b-4 border-r-4 border-primary rounded-br-xl"></div>

              <div className="absolute inset-0 overflow-hidden rounded-xl">
                <div
                  className="w-full h-1 bg-primary shadow-lg"
                  style={{
                    position: "absolute",
                    top: `${detectionProgress}%`,
                    boxShadow: "0 0 20px rgba(59, 130, 246, 0.8)",
                  }}
                ></div>
              </div>

              {isDetecting && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center bg-black/70 backdrop-blur-sm rounded-lg p-4">
                    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-white font-semibold">Detecting Badge...</p>
                    <p className="text-primary text-sm mt-1">{detectionProgress}%</p>
                  </div>
                </div>
              )}
            </div>

            <p className="text-center text-white mt-4 text-sm bg-black/50 backdrop-blur-sm rounded-full px-4 py-2">
              Point at delegate's conference badge
            </p>
          </div>
        ) : (
          /* Delegate detected */
          scannedDelegate && (
            <div className="max-w-lg mx-4">
              <div className="bg-primary/95 backdrop-blur-md rounded-2xl p-6 ar-float border-2 border-primary shadow-2xl">
                <div className="text-center mb-4">
                  <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-3 animate-bounce" />
                  <h3 className="text-white text-2xl font-bold mb-2">Delegate Detected!</h3>
                </div>

                <div className="bg-white/10 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-20 w-20 border-4 border-white/20">
                      <AvatarImage src={scannedDelegate.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-2xl">{scannedDelegate.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="text-white text-xl font-bold mb-1">{scannedDelegate.name}</h4>
                      <p className="text-white/90 text-sm font-medium mb-1">{scannedDelegate.role}</p>
                      <p className="text-white/80 text-xs">{scannedDelegate.company}</p>
                      <Badge className="mt-2 bg-white/20 text-white text-xs">
                        📍 {scannedDelegate.distance} away
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl p-3 mb-4">
                  <h5 className="text-white text-sm font-semibold mb-2">Areas of Expertise:</h5>
                  <div className="flex flex-wrap gap-1">
                    {scannedDelegate.interests.map((interest: string) => (
                      <Badge key={interest} className="bg-white/20 text-white text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-white/10 rounded-lg p-2 text-center">
                    <Zap className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                    <p className="text-white text-xs font-semibold">Innovation</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-2 text-center">
                    <Star className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                    <p className="text-white text-xs font-semibold">Leadership</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    className="flex-1 bg-white text-primary hover:bg-white/90 font-bold"
                    onClick={() => handleConnect(scannedDelegate.id)}
                    disabled={scannedDelegate.isConnected}
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    {scannedDelegate.isConnected ? "Connected" : "Connect (+10)"}
                  </Button>
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )
        )}
      </FullScreenARViewer>

      <Tabs defaultValue="scanner" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="scanner">AR Scanner</TabsTrigger>
          <TabsTrigger value="nearby">Nearby</TabsTrigger>
          <TabsTrigger value="gamification">Rewards</TabsTrigger>
          <TabsTrigger value="connections">Connections</TabsTrigger>
        </TabsList>

        <TabsContent value="scanner" className="space-y-6">
          <Card className="bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30">
            <CardHeader className="text-center">
              <div className="inline-block p-3 rounded-full bg-primary/30 mb-4 ar-glow mx-auto">
                <Scan className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">AR Badge Scanner</CardTitle>
              <CardDescription>
                Point your camera at another delegate's badge to instantly view their profile and connect
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <Button
                size="lg"
                className="ar-glow mb-4"
                onClick={handleStartScanning}
              >
                <Camera className="w-5 h-5 mr-2" />
                Start AR Scanning
              </Button>

              <p className="text-sm text-muted-foreground">
                Earn 5 tokens for each new delegate you scan, 10 tokens for connecting
              </p>
            </CardContent>
          </Card>

          {scannedDelegate && !isScanning && (
            <Card className="bg-primary/10 border-primary/30 ar-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-primary" />
                  Delegate Profile Scanned!
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-6 bg-card rounded-lg border">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={scannedDelegate.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{scannedDelegate.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-xl font-bold">{scannedDelegate.name}</h3>
                        <p className="text-lg text-muted-foreground">{scannedDelegate.role}</p>
                        <p className="text-md text-muted-foreground font-medium">{scannedDelegate.company}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Areas of Expertise:</h4>
                        <div className="flex flex-wrap gap-2">
                          {scannedDelegate.interests.map((interest: string) => (
                            <Badge key={interest} variant="secondary" className="text-sm">
                              {interest}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Professional Strengths:</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span>Network Architecture</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span>Team Leadership</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span>Innovation Strategy</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span>Technical Research</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <Badge variant="outline" className="text-sm">
                          📍 {scannedDelegate.distance} away
                        </Badge>
                        <Badge variant="outline" className="text-sm">
                          🏢 {scannedDelegate.company}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      className="flex-1"
                      onClick={() => handleConnect(scannedDelegate.id)}
                      disabled={scannedDelegate.isConnected}
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      {scannedDelegate.isConnected ? "Already Connected" : "Connect (+10 tokens)"}
                    </Button>
                    <Button variant="outline">
                      <Linkedin className="w-4 h-4 mr-2" />
                      LinkedIn
                    </Button>
                    <Button variant="outline">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="nearby" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Nearby Delegates
              </CardTitle>
              <CardDescription>Delegates within AR scanning range (10m radius)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nearbyDelegates.map((delegate) => (
                  <div
                    key={delegate.id}
                    className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-accent/5 transition-colors"
                  >
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={delegate.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{delegate.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold">{delegate.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {delegate.role} at {delegate.company}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {delegate.interests.slice(0, 2).map((interest) => (
                          <Badge key={interest} variant="outline" className="text-xs">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className="mb-2">
                        {delegate.distance}
                      </Badge>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline">
                          <Camera className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant={delegate.isConnected ? "secondary" : "default"}>
                          {delegate.isConnected ? <Users className="w-3 h-3" /> : <UserPlus className="w-3 h-3" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gamification" className="space-y-6">
          <Card className="bg-gradient-to-r from-accent/20 to-primary/20 border-accent/30">
            <CardHeader className="text-center">
              <div className="inline-block p-3 rounded-full bg-accent/30 mb-4 ar-glow mx-auto">
                <Trophy className="w-8 h-8 text-accent" />
              </div>
              <CardTitle className="text-2xl">Networking Rewards</CardTitle>
              <CardDescription>Earn tokens through AR interactions and unlock exclusive prizes</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">{tokens}</div>
              <p className="text-muted-foreground mb-4">Digital Tokens</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{gamificationData.level}</span>
                  <span>{gamificationData.nextLevel}</span>
                </div>
                <Progress value={gamificationData.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">{100 - gamificationData.progress}% to next level</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {gamificationData.achievements.map((achievement) => {
                  const Icon = achievement.icon
                  return (
                    <div
                      key={achievement.id}
                      className={`p-4 border rounded-lg ${
                        achievement.unlocked ? "bg-accent/10 border-accent/30" : "bg-muted/10 border-muted/30"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-lg ${achievement.unlocked ? "bg-accent/20" : "bg-muted/20"}`}>
                          <Icon
                            className={`w-5 h-5 ${achievement.unlocked ? "text-accent" : "text-muted-foreground"}`}
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold">{achievement.name}</h3>
                          {achievement.unlocked && (
                            <Badge variant="secondary" className="text-xs">
                              Unlocked
                            </Badge>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="w-5 h-5" />
                Prize Store
              </CardTitle>
              <CardDescription>Redeem your tokens for exclusive GKLS 2025 rewards</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {gamificationData.prizes.map((prize) => (
                  <div key={prize.id} className="p-4 border border-border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{prize.name}</h3>
                      <Badge variant={prize.claimed ? "secondary" : "outline"}>{prize.tokens} tokens</Badge>
                    </div>
                    <Button
                      className="w-full mt-2"
                      variant={prize.claimed ? "secondary" : "default"}
                      disabled={prize.claimed || tokens < prize.tokens}
                      onClick={() => claimPrize(prize.id, prize.tokens)}
                    >
                      {prize.claimed ? "Claimed" : tokens >= prize.tokens ? "Claim Prize" : "Insufficient Tokens"}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="connections" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                My Connections
              </CardTitle>
              <CardDescription>Delegates you've connected with through AR networking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nearbyDelegates
                  .filter((d) => d.isConnected)
                  .map((delegate) => (
                    <div key={delegate.id} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={delegate.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{delegate.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold">{delegate.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {delegate.role} at {delegate.company}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {delegate.interests.map((interest) => (
                            <Badge key={interest} variant="outline" className="text-xs">
                              {interest}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Linkedin className="w-3 h-3 mr-1" />
                          LinkedIn
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-3 h-3 mr-1" />
                          Message
                        </Button>
                      </div>
                    </div>
                  ))}

                {nearbyDelegates.filter((d) => d.isConnected).length === 0 && (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No connections yet</h3>
                    <p className="text-muted-foreground mb-4">Start scanning delegate badges to build your network</p>
                    <Button onClick={handleStartScanning}>
                      <Camera className="w-4 h-4 mr-2" />
                      Start AR Scanning
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

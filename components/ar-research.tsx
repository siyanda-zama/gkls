"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FullScreenARViewer } from "@/components/full-screen-ar-viewer"
import {
  Camera,
  FileText,
  Play,
  BookOpen,
  Microscope,
  BarChart3,
  Video,
  Download,
  Eye,
  ThumbsUp,
  CheckCircle,
  Sparkles,
} from "lucide-react"

const researchPosters = [
  {
    id: 1,
    title: "5G Network Slicing for IoT Applications",
    authors: "Dr. Sarah Chen, Prof. Michael Kim",
    institution: "TechCorp Research Labs",
    category: "5G Networks",
    abstract:
      "This research explores advanced network slicing techniques for optimizing IoT device connectivity in 5G environments...",
    arContent: {
      type: "3d-model",
      description: "Interactive 3D visualization of network topology",
      hasVideo: true,
      hasGraphs: true,
    },
    views: 247,
    likes: 34,
    downloads: 12,
  },
  {
    id: 2,
    title: "Holographic Communications in 6G Networks",
    authors: "Prof. Lisa Zhang, Dr. James Wilson",
    institution: "Future Networks Institute",
    category: "6G Research",
    abstract:
      "Investigation into holographic data transmission protocols and their implementation in next-generation wireless networks...",
    arContent: {
      type: "hologram",
      description: "Holographic communication demonstration",
      hasVideo: true,
      hasGraphs: false,
    },
    views: 189,
    likes: 28,
    downloads: 8,
  },
  {
    id: 3,
    title: "Edge Computing Optimization for Smart Cities",
    authors: "Dr. Alex Rodriguez, Maria Santos",
    institution: "Urban Tech Solutions",
    category: "Edge Computing",
    abstract: "Novel approaches to edge computing resource allocation in smart city infrastructure deployments...",
    arContent: {
      type: "interactive-graph",
      description: "Real-time performance analytics visualization",
      hasVideo: false,
      hasGraphs: true,
    },
    views: 156,
    likes: 19,
    downloads: 15,
  },
]

const conferenceProceedings = [
  {
    id: 1,
    session: "Opening Keynote",
    title: "The Future of 6G: Beyond Connectivity",
    speaker: "Dr. Sarah Chen",
    duration: "45 min",
    summary: "Comprehensive overview of 6G technology roadmap and revolutionary applications",
    arFeatures: ["Interactive timeline", "Technology demos", "Future scenarios"],
  },
  {
    id: 2,
    session: "Panel Discussion",
    title: "5G Network Optimization Strategies",
    speaker: "Industry Expert Panel",
    duration: "60 min",
    summary: "Deep dive into real-world 5G deployment challenges and optimization techniques",
    arFeatures: ["Network visualizations", "Performance metrics", "Case studies"],
  },
  {
    id: 3,
    session: "Technical Session",
    title: "AR/VR Applications in Telecommunications",
    speaker: "Prof. Michael Rodriguez",
    duration: "30 min",
    summary: "Hands-on exploration of AR and VR technologies in telecom infrastructure",
    arFeatures: ["Live AR demos", "VR experiences", "Interactive models"],
  },
]

export function ARResearch() {
  const [selectedPoster, setSelectedPoster] = useState<any>(null)
  const [isARActive, setIsARActive] = useState(false)
  const [selectedProceeding, setSelectedProceeding] = useState<any>(null)
  const [arContentType, setArContentType] = useState<"poster" | "proceeding">("poster")
  const [contentDetected, setContentDetected] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)

  const handleScanPoster = (poster: any) => {
    setSelectedPoster(poster)
    setArContentType("poster")
    setIsARActive(true)
    setContentDetected(false)
    setScanProgress(0)
  }

  const handleScanProceeding = (proceeding: any) => {
    setSelectedProceeding(proceeding)
    setArContentType("proceeding")
    setIsARActive(true)
    setContentDetected(false)
    setScanProgress(0)
  }

  const closeARViewer = () => {
    setIsARActive(false)
    setContentDetected(false)
    setScanProgress(0)
  }

  // Auto-detect content after 3 seconds of scanning
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isARActive && !contentDetected) {
      interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            setContentDetected(true)
            return 100
          }
          return prev + 5
        })
      }, 150) // 3 seconds total (100 / 5 * 150ms)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isARActive, contentDetected])

  return (
    <div className="space-y-6">
      {/* Full-screen AR Viewer */}
      <FullScreenARViewer
        isOpen={isARActive}
        onClose={closeARViewer}
        title="AR Research Mode"
        statusText={contentDetected ? "Content Detected" : `Scanning... ${scanProgress}%`}
      >
        {!contentDetected ? (
          /* Scanning state */
          <div className="relative">
            {/* Scanning Frame */}
            <div className="w-80 h-60 border-2 border-chart-3 rounded-lg relative">
              {/* Corner markers */}
              <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-chart-3 rounded-tl-lg"></div>
              <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-chart-3 rounded-tr-lg"></div>
              <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-chart-3 rounded-bl-lg"></div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-chart-3 rounded-br-lg"></div>

              {/* Scanning line animation */}
              <div className="absolute inset-0 overflow-hidden">
                <div
                  className="w-full h-1 bg-chart-3 shadow-lg shadow-chart-3"
                  style={{
                    position: "absolute",
                    top: `${scanProgress}%`,
                    boxShadow: "0 0 20px rgba(34, 197, 94, 0.8)",
                  }}
                ></div>
              </div>

              {/* Progress text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center bg-black/70 backdrop-blur-sm rounded-lg p-4">
                  <Sparkles className="w-12 h-12 text-chart-3 mx-auto mb-2 animate-pulse" />
                  <p className="text-white font-semibold">Detecting Content...</p>
                  <p className="text-chart-3 text-sm mt-1">{scanProgress}%</p>
                </div>
              </div>
            </div>

            <p className="text-center text-white mt-4 text-sm bg-black/50 backdrop-blur-sm rounded-full px-4 py-2">
              {arContentType === "poster" ? "Point at research poster" : "Point at proceedings document"}
            </p>
          </div>
        ) : (
          /* Content detected state */
          <div className="max-w-md mx-4">
            {arContentType === "poster" && selectedPoster && (
              <div className="bg-primary/95 backdrop-blur-md rounded-2xl p-6 ar-float border-2 border-primary shadow-2xl">
                <div className="text-center text-primary-foreground">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-400" />
                  <h3 className="text-xl font-bold mb-3">Research Poster Detected!</h3>
                  <div className="bg-primary-foreground/10 rounded-lg p-3 mb-4">
                    <h4 className="text-lg font-semibold mb-2">{selectedPoster.title}</h4>
                    <p className="text-sm text-primary-foreground/80">{selectedPoster.arContent.description}</p>
                  </div>

                  {/* AR Content Visualization */}
                  {selectedPoster.arContent.type === "3d-model" && (
                    <div className="space-y-3 mb-4">
                      <div className="w-48 h-48 mx-auto bg-gradient-to-br from-accent/40 to-accent/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                        <div className="w-24 h-24 bg-accent rounded-xl animate-spin absolute"></div>
                        <div className="w-32 h-32 border-4 border-accent rounded-xl animate-ping absolute"></div>
                        <div className="relative z-10 text-accent-foreground font-bold">3D Model</div>
                      </div>
                      <p className="text-sm font-medium">Interactive 3D Network Topology</p>
                    </div>
                  )}

                  {selectedPoster.arContent.type === "hologram" && (
                    <div className="space-y-3 mb-4">
                      <div className="w-48 h-48 mx-auto bg-gradient-to-t from-accent/50 via-accent/30 to-transparent rounded-full flex items-center justify-center relative ar-glow overflow-hidden">
                        <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent/50 rounded-full animate-pulse absolute"></div>
                        <div className="w-24 h-24 border-2 border-accent rounded-full animate-ping absolute"></div>
                        <div className="w-32 h-32 border border-accent/50 rounded-full animate-pulse absolute"></div>
                      </div>
                      <p className="text-sm font-medium">Holographic Communication Demo</p>
                    </div>
                  )}

                  {selectedPoster.arContent.type === "interactive-graph" && (
                    <div className="space-y-3 mb-4">
                      <div className="w-48 h-32 mx-auto bg-card/20 backdrop-blur-sm rounded-xl flex items-end justify-center gap-2 p-4">
                        {[50, 80, 40, 95, 65].map((height, i) => (
                          <div
                            key={i}
                            className="bg-gradient-to-t from-accent to-accent/50 rounded-lg flex-1 animate-pulse"
                            style={{ height: `${height}%`, animationDelay: `${i * 0.1}s` }}
                          ></div>
                        ))}
                      </div>
                      <p className="text-sm font-medium">Real-time Performance Analytics</p>
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-2 justify-center">
                    {selectedPoster.arContent.hasVideo && (
                      <Button size="sm" variant="secondary" className="bg-primary-foreground/20 text-primary-foreground">
                        <Video className="w-4 h-4 mr-1" />
                        Video
                      </Button>
                    )}
                    {selectedPoster.arContent.hasGraphs && (
                      <Button size="sm" variant="secondary" className="bg-primary-foreground/20 text-primary-foreground">
                        <BarChart3 className="w-4 h-4 mr-1" />
                        Data
                      </Button>
                    )}
                    <Button size="sm" variant="secondary" className="bg-primary-foreground/20 text-primary-foreground">
                      <Download className="w-4 h-4 mr-1" />
                      PDF
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {arContentType === "proceeding" && selectedProceeding && (
              <div className="bg-accent/95 backdrop-blur-md rounded-2xl p-6 ar-float border-2 border-accent shadow-2xl">
                <div className="text-center text-accent-foreground">
                  <BookOpen className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Proceeding Detected!</h3>
                  <div className="bg-accent-foreground/10 rounded-lg p-3 mb-4">
                    <h4 className="text-lg font-semibold mb-2">{selectedProceeding.title}</h4>
                    <p className="text-sm text-accent-foreground/80">{selectedProceeding.summary}</p>
                  </div>

                  {/* AR Features grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {selectedProceeding.arFeatures.map((feature: string, i: number) => (
                      <div key={i} className="bg-accent-foreground/20 rounded-lg p-3">
                        <p className="text-xs font-medium">{feature}</p>
                      </div>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2 justify-center">
                    <Button size="sm" variant="secondary" className="bg-accent-foreground/20 text-accent-foreground">
                      <Play className="w-4 h-4 mr-1" />
                      Watch
                    </Button>
                    <Button size="sm" variant="secondary" className="bg-accent-foreground/20 text-accent-foreground">
                      <FileText className="w-4 h-4 mr-1" />
                      Slides
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </FullScreenARViewer>

      <Tabs defaultValue="posters" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="posters">Research Posters</TabsTrigger>
          <TabsTrigger value="proceedings">Proceedings</TabsTrigger>
        </TabsList>

        <TabsContent value="posters" className="space-y-6">
          {/* AR Poster Scanner Card */}
          <Card className="bg-gradient-to-r from-chart-3/20 to-primary/20 border-chart-3/30">
            <CardHeader className="text-center">
              <div className="inline-block p-3 rounded-full bg-chart-3/30 mb-4 ar-glow mx-auto">
                <Microscope className="w-8 h-8 text-chart-3" />
              </div>
              <CardTitle className="text-2xl">AR Research Engagement</CardTitle>
              <CardDescription>
                Scan research posters and QR markers to reveal interactive 3D models, video abstracts, and data
                visualizations
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Research Posters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchPosters.map((poster) => (
              <Card key={poster.id} className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{poster.category}</Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Eye className="w-3 h-3" />
                      {poster.views}
                    </div>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{poster.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {poster.authors} • {poster.institution}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{poster.abstract}</p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs">
                      <Badge variant="outline" className="text-xs">
                        {poster.arContent.type}
                      </Badge>
                      {poster.arContent.hasVideo && (
                        <Badge variant="outline" className="text-xs">
                          <Video className="w-3 h-3 mr-1" />
                          Video
                        </Badge>
                      )}
                      {poster.arContent.hasGraphs && (
                        <Badge variant="outline" className="text-xs">
                          <BarChart3 className="w-3 h-3 mr-1" />
                          Graphs
                        </Badge>
                      )}
                    </div>

                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="w-3 h-3" />
                          {poster.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="w-3 h-3" />
                          {poster.downloads}
                        </span>
                      </div>
                    </div>

                    <Button className="w-full ar-glow" onClick={() => handleScanPoster(poster)}>
                      <Camera className="w-4 h-4 mr-2" />
                      Scan with AR
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="proceedings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Interactive Conference Proceedings
              </CardTitle>
              <CardDescription>Scan the GKLS logo or program to access AR-enhanced session summaries</CardDescription>
            </CardHeader>
          </Card>

          <div className="space-y-4">
            {conferenceProceedings.map((proceeding) => (
              <Card key={proceeding.id} className="hover:bg-accent/5 transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs">
                          {proceeding.session}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{proceeding.duration}</span>
                      </div>
                      <h3 className="font-semibold text-lg mb-1">{proceeding.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{proceeding.speaker}</p>
                      <p className="text-sm text-muted-foreground">{proceeding.summary}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">AR Features:</p>
                      <div className="flex flex-wrap gap-1">
                        {proceeding.arFeatures.map((feature) => (
                          <Badge key={feature} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full ar-glow" onClick={() => handleScanProceeding(proceeding)}>
                      <Camera className="w-4 h-4 mr-2" />
                      View AR Summary
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

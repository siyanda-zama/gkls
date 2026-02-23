"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  MessageCircle,
  Send,
  Users,
  Eye,
  Wifi,
  WifiOff,
  Maximize,
  Settings,
  ThumbsUp,
  Share,
  FileText,
  Download,
} from "lucide-react"

const liveStreams = [
  {
    id: "keynote-1",
    title: "Opening Keynote: Future of 6G Networks",
    speaker: "Dr. Sarah Chen",
    hall: "Main Hall A",
    status: "live",
    viewers: 1247,
    startTime: "09:00",
    endTime: "10:00",
    description: "Exploring the revolutionary potential of 6G technology and its impact on global communications.",
  },
  {
    id: "panel-5g",
    title: "5G Network Optimization Panel",
    speaker: "Industry Experts Panel",
    hall: "Conference Hall B",
    status: "upcoming",
    viewers: 0,
    startTime: "10:30",
    endTime: "11:30",
    description: "Deep dive into advanced 5G optimization techniques and real-world deployment strategies.",
  },
  {
    id: "ar-demo",
    title: "AR/VR in Telecommunications",
    speaker: "Prof. Michael Rodriguez",
    hall: "Innovation Lab",
    status: "upcoming",
    viewers: 0,
    startTime: "14:00",
    endTime: "15:00",
    description: "Hands-on demonstration of AR and VR applications in modern telecommunications infrastructure.",
  },
]

const chatMessages = [
  { id: 1, user: "Alex Chen", message: "Great insights on 6G latency improvements!", time: "09:15", isQuestion: false },
  {
    id: 2,
    user: "Maria Santos",
    message: "Question: How will 6G handle edge computing integration?",
    time: "09:16",
    isQuestion: true,
  },
  {
    id: 3,
    user: "Dr. Kim Park",
    message: "The holographic communication demo was amazing",
    time: "09:17",
    isQuestion: false,
  },
  {
    id: 4,
    user: "James Wilson",
    message: "When will we see commercial 6G deployment?",
    time: "09:18",
    isQuestion: true,
  },
  { id: 5, user: "Lisa Zhang", message: "Excellent presentation on network slicing", time: "09:19", isQuestion: false },
]

export function LiveStreaming() {
  const [selectedStream, setSelectedStream] = useState(liveStreams[0])
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [chatMessage, setChatMessage] = useState("")
  const [messages, setMessages] = useState(chatMessages)
  const [isConnected, setIsConnected] = useState(true)
  const [showResearchPaper, setShowResearchPaper] = useState(false)

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage = {
        id: messages.length + 1,
        user: "You",
        message: chatMessage,
        time: new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit" }),
        isQuestion: chatMessage.includes("?"),
      }
      setMessages([...messages, newMessage])
      setChatMessage("")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-destructive text-destructive-foreground animate-pulse"
      case "upcoming":
        return "bg-accent text-accent-foreground"
      case "ended":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* Stream Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {liveStreams.map((stream) => (
          <Card
            key={stream.id}
            className={`cursor-pointer transition-all hover:scale-105 ${
              selectedStream.id === stream.id ? "ring-2 ring-primary bg-primary/5" : ""
            }`}
            onClick={() => setSelectedStream(stream)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <Badge className={getStatusColor(stream.status)}>
                  {stream.status === "live" && <Wifi className="w-3 h-3 mr-1" />}
                  {stream.status.toUpperCase()}
                </Badge>
                {stream.status === "live" && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Eye className="w-3 h-3" />
                    {stream.viewers.toLocaleString()}
                  </div>
                )}
              </div>
              <CardTitle className="text-sm line-clamp-2">{stream.title}</CardTitle>
              <CardDescription className="text-xs">
                {stream.speaker} • {stream.hall}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{stream.description}</p>
              <p className="text-xs font-medium">
                {stream.startTime} - {stream.endTime}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Streaming Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Player */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className={`relative ${isFullscreen ? "fixed inset-0 z-50 bg-black" : "aspect-video"}`}>
                {/* Simulated Video Stream */}
                <div className="w-full h-full bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center relative overflow-hidden">
                  {selectedStream.status === "live" ? (
                    <>
                      {/* Simulated live video background */}
                      <div className="absolute inset-0 bg-[url('/conference-speaker-presentation.jpg')] bg-cover bg-center opacity-60"></div>

                      {/* Live indicator */}
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <Badge className="bg-destructive text-destructive-foreground animate-pulse">
                          <Wifi className="w-3 h-3 mr-1" />
                          LIVE
                        </Badge>
                        <Badge variant="secondary" className="bg-black/50 text-white">
                          {selectedStream.viewers.toLocaleString()} viewers
                        </Badge>
                      </div>

                      {/* Connection status */}
                      <div className="absolute top-4 right-4">
                        {isConnected ? (
                          <Badge variant="secondary" className="bg-chart-3/20 text-green-400 border-chart-3/30">
                            <Wifi className="w-3 h-3 mr-1" />
                            Connected
                          </Badge>
                        ) : (
                          <Badge variant="destructive" className="bg-red-500/20 text-red-400 border-red-500/30">
                            <WifiOff className="w-3 h-3 mr-1" />
                            Reconnecting...
                          </Badge>
                        )}
                      </div>

                      {/* Speaker info overlay */}
                      <div className="absolute bottom-20 left-4 right-4">
                        <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4">
                          <h3 className="text-white font-semibold text-lg">{selectedStream.title}</h3>
                          <p className="text-white/80 text-sm">{selectedStream.speaker}</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center">
                      <div className="p-6 rounded-full bg-muted/50 mb-4 mx-auto w-fit">
                        <Play className="w-12 h-12 text-muted-foreground" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Stream Starting Soon</h3>
                      <p className="text-muted-foreground">
                        {selectedStream.title} begins at {selectedStream.startTime}
                      </p>
                    </div>
                  )}

                  {/* Video Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-white hover:bg-white/20"
                          onClick={() => setIsPlaying(!isPlaying)}
                          disabled={selectedStream.status !== "live"}
                        >
                          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-white hover:bg-white/20"
                          onClick={() => setIsMuted(!isMuted)}
                        >
                          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </Button>
                        <span className="text-white text-sm">
                          {selectedStream.startTime} - {selectedStream.endTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                          <ThumbsUp className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                          <Share className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                          <Settings className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-white hover:bg-white/20"
                          onClick={() => setIsFullscreen(!isFullscreen)}
                        >
                          <Maximize className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Session Details with Research Paper Tab */}
          <Card className="mt-4">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">{selectedStream.title}</CardTitle>
                  <CardDescription className="text-base mt-1">
                    {selectedStream.speaker} • {selectedStream.hall}
                  </CardDescription>
                </div>
                <Badge className={getStatusColor(selectedStream.status)}>{selectedStream.status.toUpperCase()}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{selectedStream.description}</p>
              <Tabs defaultValue="details" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="details">Session Details</TabsTrigger>
                  <TabsTrigger value="research">Research Paper</TabsTrigger>
                </TabsList>
                <TabsContent value="details" className="space-y-4">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4 text-muted-foreground" />
                      <span>{selectedStream.viewers.toLocaleString()} viewers</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span>Interactive Q&A enabled</span>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="research" className="space-y-4">
                  <Card className="bg-accent/5">
                    <CardHeader>
                      <CardTitle className="text-lg">Associated Research Paper</CardTitle>
                      <CardDescription>"Advanced 6G Network Architecture: A Comprehensive Analysis"</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="aspect-[4/3] bg-muted rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Research Paper Preview</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-semibold">Abstract</h4>
                          <p className="text-sm text-muted-foreground">
                            This paper presents a comprehensive analysis of 6G network architecture, focusing on
                            revolutionary approaches to connectivity, latency reduction, and integration with emerging
                            technologies...
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Download className="w-3 h-3 mr-1" />
                            Download PDF
                          </Button>
                          <Button size="sm" variant="outline">
                            <Share className="w-3 h-3 mr-1" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Live Chat & Q&A
                </CardTitle>
                <div className="flex gap-2">
                  <Badge variant="secondary">{messages.length} messages</Badge>
                  <Badge variant="outline" className="text-xs">
                    Moderated
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <Tabs defaultValue="chat" className="flex-1 flex flex-col">
                <TabsList className="mx-4 mb-4">
                  <TabsTrigger value="chat" className="flex-1">
                    Chat
                  </TabsTrigger>
                  <TabsTrigger value="questions" className="flex-1">
                    Q&A
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="chat" className="flex-1 flex flex-col m-0">
                  <ScrollArea className="flex-1 px-4">
                    <div className="space-y-3">
                      {messages.map((msg) => (
                        <div key={msg.id} className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{msg.user}</span>
                            <span className="text-xs text-muted-foreground">{msg.time}</span>
                            {msg.isQuestion && (
                              <Badge variant="outline" className="text-xs">
                                Question
                              </Badge>
                            )}
                            {msg.user === "Dr. Sarah Chen" && (
                              <Badge variant="secondary" className="text-xs">
                                Speaker
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground pl-0">{msg.message}</p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>
                <TabsContent value="questions" className="flex-1 flex flex-col m-0">
                  <ScrollArea className="flex-1 px-4">
                    <div className="space-y-3">
                      {messages
                        .filter((msg) => msg.isQuestion)
                        .map((msg) => (
                          <div key={msg.id} className="p-3 bg-accent/10 rounded-lg">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium">{msg.user}</span>
                              <span className="text-xs text-muted-foreground">{msg.time}</span>
                              <Badge variant="outline" className="text-xs">
                                For Speaker
                              </Badge>
                            </div>
                            <p className="text-sm">{msg.message}</p>
                          </div>
                        ))}
                    </div>
                  </ScrollArea>
                </TabsContent>
              </Tabs>
              {/* Message Input */}
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your message or question..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} disabled={!chatMessage.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Add "?" to your message to submit as a question for the speaker
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

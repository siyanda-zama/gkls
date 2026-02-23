"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Video,
  MessageSquare,
  HelpCircle,
  Users,
  BarChart2,
  Send,
  ThumbsUp,
  Heart,
  Lightbulb,
  Maximize,
  Volume2,
  Settings,
  X,
  Circle,
  CheckCircle2,
  TrendingUp,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface LivestreamHubProps {
  sessionTitle: string
  sessionId: string
  livestreamUrl: string
  speaker: string
  inPersonCount: number
  virtualCount: number
  onClose?: () => void
}

interface ChatMessage {
  id: string
  userId: string
  userName: string
  userRole: "in-person" | "virtual" | "sponsor"
  message: string
  timestamp: Date
}

interface Question {
  id: string
  userId: string
  userName: string
  question: string
  upvotes: number
  answered: boolean
  timestamp: Date
}

interface Poll {
  id: string
  question: string
  options: { id: string; text: string; votes: number }[]
  totalVotes: number
  active: boolean
}

interface Attendee {
  id: string
  name: string
  role: "in-person" | "virtual" | "sponsor"
  status: "watching" | "away"
  location?: string
}

export function LivestreamHub({
  sessionTitle,
  sessionId,
  livestreamUrl,
  speaker,
  inPersonCount,
  virtualCount,
  onClose,
}: LivestreamHubProps) {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      userId: "user1",
      userName: "Sarah Chen",
      userRole: "in-person",
      message: "Great presentation so far!",
      timestamp: new Date(Date.now() - 120000),
    },
    {
      id: "2",
      userId: "user2",
      userName: "Michael Roberts",
      userRole: "virtual",
      message: "Can you share the slides after the session?",
      timestamp: new Date(Date.now() - 60000),
    },
  ])
  const [newMessage, setNewMessage] = useState("")

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: "q1",
      userId: "user3",
      userName: "John Smith",
      question: "How does the 5G implementation affect latency in rural areas?",
      upvotes: 24,
      answered: false,
      timestamp: new Date(Date.now() - 180000),
    },
    {
      id: "q2",
      userId: "user4",
      userName: "Lisa Wong",
      question: "What are the power consumption considerations for edge computing?",
      upvotes: 18,
      answered: false,
      timestamp: new Date(Date.now() - 240000),
    },
  ])
  const [newQuestion, setNewQuestion] = useState("")

  const [currentPoll, setCurrentPoll] = useState<Poll>({
    id: "poll1",
    question: "Which 5G use case interests you most?",
    options: [
      { id: "opt1", text: "IoT & Smart Cities", votes: 45 },
      { id: "opt2", text: "Enhanced Mobile Broadband", votes: 32 },
      { id: "opt3", text: "Mission-Critical Services", votes: 28 },
      { id: "opt4", text: "Industrial Automation", votes: 38 },
    ],
    totalVotes: 143,
    active: true,
  })
  const [selectedPollOption, setSelectedPollOption] = useState<string | null>(null)

  const [attendees, setAttendees] = useState<Attendee[]>([
    { id: "a1", name: "Sarah Chen", role: "in-person", status: "watching", location: "Hall A" },
    { id: "a2", name: "Michael Roberts", role: "virtual", status: "watching", location: "Remote - USA" },
    { id: "a3", name: "Dr. Patel", role: "sponsor", status: "watching", location: "Booth A3" },
    { id: "a4", name: "Emily Johnson", role: "virtual", status: "watching", location: "Remote - UK" },
  ])

  const [reactions, setReactions] = useState({ likes: 156, hearts: 89, ideas: 34 })
  const [quality, setQuality] = useState<"auto" | "1080p" | "720p" | "480p">("auto")

  const chatScrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight
    }
  }, [chatMessages])

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: ChatMessage = {
        id: Date.now().toString(),
        userId: "current-user",
        userName: "You",
        userRole: "virtual",
        message: newMessage,
        timestamp: new Date(),
      }
      setChatMessages([...chatMessages, message])
      setNewMessage("")
    }
  }

  const handleAskQuestion = () => {
    if (newQuestion.trim()) {
      const question: Question = {
        id: Date.now().toString(),
        userId: "current-user",
        userName: "You",
        question: newQuestion,
        upvotes: 0,
        answered: false,
        timestamp: new Date(),
      }
      setQuestions([...questions, question])
      setNewQuestion("")
    }
  }

  const handleUpvote = (questionId: string) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId ? { ...q, upvotes: q.upvotes + 1 } : q
      )
    )
  }

  const handleVotePoll = (optionId: string) => {
    if (!selectedPollOption) {
      setSelectedPollOption(optionId)
      setCurrentPoll({
        ...currentPoll,
        options: currentPoll.options.map((opt) =>
          opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
        ),
        totalVotes: currentPoll.totalVotes + 1,
      })
    }
  }

  const handleReaction = (type: "likes" | "hearts" | "ideas") => {
    setReactions({ ...reactions, [type]: reactions[type] + 1 })
  }

  const getRoleBadge = (role: "in-person" | "virtual" | "sponsor") => {
    switch (role) {
      case "in-person":
        return <Badge className="bg-chart-3 text-xs">📍 In-Person</Badge>
      case "virtual":
        return <Badge className="bg-accent text-xs">💻 Virtual</Badge>
      case "sponsor":
        return <Badge className="bg-primary text-xs">🏢 Sponsor</Badge>
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/20 ar-glow">
              <Circle className="w-5 h-5 text-red-500 fill-red-500 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold">{sessionTitle}</h1>
              <p className="text-xs text-muted-foreground">
                Speaker: {speaker} • {inPersonCount + virtualCount} attendees live
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              <Users className="w-3 h-3 mr-1" />
              {inPersonCount} in-person
            </Badge>
            <Badge variant="outline" className="text-xs">
              <Video className="w-3 h-3 mr-1" />
              {virtualCount} virtual
            </Badge>
            {onClose && (
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-64px)]">
        {/* Video Player */}
        <div className="flex-1 bg-black relative">
          <iframe
            src={livestreamUrl}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

          {/* Stream Controls Overlay */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button size="sm" variant="secondary" className="bg-black/70 backdrop-blur-sm">
                <Volume2 className="w-4 h-4" />
              </Button>
              <select
                value={quality}
                onChange={(e) => setQuality(e.target.value as any)}
                className="bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded"
              >
                <option value="auto">Auto</option>
                <option value="1080p">1080p</option>
                <option value="720p">720p</option>
                <option value="480p">480p</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="bg-black/70 backdrop-blur-sm"
                onClick={() => handleReaction("likes")}
              >
                <ThumbsUp className="w-4 h-4 mr-1" />
                {reactions.likes}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="bg-black/70 backdrop-blur-sm"
                onClick={() => handleReaction("hearts")}
              >
                <Heart className="w-4 h-4 mr-1" />
                {reactions.hearts}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="bg-black/70 backdrop-blur-sm"
                onClick={() => handleReaction("ideas")}
              >
                <Lightbulb className="w-4 h-4 mr-1" />
                {reactions.ideas}
              </Button>
            </div>

            <Button size="sm" variant="secondary" className="bg-black/70 backdrop-blur-sm">
              <Maximize className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Sidebar - Teams Style */}
        <div className="w-96 border-l border-border bg-card flex flex-col">
          <Tabs defaultValue="chat" className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="chat">
                <MessageSquare className="w-4 h-4 mr-1" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="qa">
                <HelpCircle className="w-4 h-4 mr-1" />
                Q&A
              </TabsTrigger>
              <TabsTrigger value="polls">
                <BarChart2 className="w-4 h-4 mr-1" />
                Polls
              </TabsTrigger>
              <TabsTrigger value="people">
                <Users className="w-4 h-4 mr-1" />
                People
              </TabsTrigger>
            </TabsList>

            {/* Chat Tab */}
            <TabsContent value="chat" className="flex-1 flex flex-col">
              <ScrollArea className="flex-1 p-4" ref={chatScrollRef}>
                <div className="space-y-4">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="flex gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback>{msg.userName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold">{msg.userName}</span>
                          {getRoleBadge(msg.userRole)}
                          <span className="text-xs text-muted-foreground">
                            {msg.timestamp.toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{msg.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-4 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button size="icon" onClick={handleSendMessage}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Q&A Tab */}
            <TabsContent value="qa" className="flex-1 flex flex-col">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {questions
                    .sort((a, b) => b.upvotes - a.upvotes)
                    .map((q) => (
                      <Card key={q.id} className={q.answered ? "bg-chart-3/10" : ""}>
                        <CardContent className="pt-4">
                          <div className="flex gap-3">
                            <div className="flex flex-col items-center">
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8 w-8 p-0"
                                onClick={() => handleUpvote(q.id)}
                              >
                                <TrendingUp className="w-4 h-4" />
                              </Button>
                              <span className="text-xs font-bold mt-1">{q.upvotes}</span>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-sm font-semibold">{q.userName}</span>
                                {q.answered && (
                                  <Badge className="bg-chart-3 text-xs">
                                    <CheckCircle2 className="w-3 h-3 mr-1" />
                                    Answered
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm">{q.question}</p>
                              <span className="text-xs text-muted-foreground">
                                {q.timestamp.toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </ScrollArea>
              <div className="p-4 border-t border-border">
                <div className="space-y-2">
                  <Input
                    placeholder="Ask a question..."
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAskQuestion()}
                  />
                  <Button className="w-full" onClick={handleAskQuestion}>
                    <Send className="w-4 h-4 mr-2" />
                    Submit Question
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Polls Tab */}
            <TabsContent value="polls" className="flex-1 flex flex-col p-4">
              {currentPoll.active ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{currentPoll.question}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {currentPoll.totalVotes} total votes
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {currentPoll.options.map((option) => {
                      const percentage = (option.votes / currentPoll.totalVotes) * 100 || 0
                      const isSelected = selectedPollOption === option.id

                      return (
                        <button
                          key={option.id}
                          className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                            isSelected
                              ? "border-primary bg-primary/10"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => handleVotePoll(option.id)}
                          disabled={!!selectedPollOption}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">{option.text}</span>
                            <span className="text-sm font-bold">{percentage.toFixed(0)}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          {selectedPollOption && (
                            <p className="text-xs text-muted-foreground mt-1">
                              {option.votes} votes
                            </p>
                          )}
                        </button>
                      )
                    })}
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <BarChart2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No active polls at the moment</p>
                </div>
              )}
            </TabsContent>

            {/* People Tab */}
            <TabsContent value="people" className="flex-1 flex flex-col">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {attendees.map((attendee) => (
                    <div
                      key={attendee.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted"
                    >
                      <Avatar className="w-10 h-10">
                        <AvatarFallback>{attendee.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{attendee.name}</p>
                        <div className="flex items-center gap-2">
                          {getRoleBadge(attendee.role)}
                          <span className="text-xs text-muted-foreground">
                            {attendee.location}
                          </span>
                        </div>
                      </div>
                      <div
                        className={`w-2 h-2 rounded-full ${
                          attendee.status === "watching"
                            ? "bg-chart-3 animate-pulse"
                            : "bg-gray-500"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

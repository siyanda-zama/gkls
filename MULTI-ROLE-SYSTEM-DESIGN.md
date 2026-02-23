# 🎭 Multi-Role System Design - SATNAC 2025

## Problem Statement

**Current State**: The app only serves **in-person attendees** with physical AR features.

**Missing User Types:**
1. **Sponsors/Exhibitors** - Need real-time booth analytics and lead management
2. **Virtual Attendees** - Can't attend physically, need livestream + remote engagement
3. **Hybrid Experience** - Seamless interaction between physical and virtual attendees

---

## 👥 User Types & Pain Points

### 1. **In-Person Attendees** (Current)
✅ **What Works:**
- AR venue navigation
- Badge scanning
- Sponsor booth visits
- Treasure hunt
- Research poster scanning

❌ **What's Missing:**
- Can't see which sessions are being livestreamed
- No interaction with virtual attendees
- Can't share experiences with remote colleagues

---

### 2. **Virtual Attendees** (NOT ADDRESSED)
**Pain Points:**
- ❌ Can't attend physically due to travel/cost/time
- ❌ Feel disconnected from the event
- ❌ Miss out on networking opportunities
- ❌ Can't visit sponsor booths
- ❌ No access to AR experiences
- ❌ Can't participate in treasure hunts

**What They Need:**
- ✅ Livestream access to all sessions
- ✅ Real-time chat during sessions
- ✅ Virtual booth visits with video calls
- ✅ Digital networking (video meetings)
- ✅ Access to research materials
- ✅ Virtual treasure hunt/gamification
- ✅ Ability to capture leads remotely
- ✅ Feeling of presence at the event

---

### 3. **Sponsors/Exhibitors** (PARTIALLY ADDRESSED)
**Pain Points:**
- ✅ Can view analytics (dashboard exists)
- ❌ Can't see real-time booth visitors
- ❌ Can't interact with visitors (physical or virtual)
- ❌ Can't manage their booth content
- ❌ Can't host virtual booth sessions
- ❌ Can't see who's online vs in-person
- ❌ Can't export leads easily
- ❌ Can't respond to questions in real-time

**What They Need:**
- ✅ Live dashboard showing current visitors
- ✅ Real-time chat with booth visitors
- ✅ Video call capability for deep conversations
- ✅ Lead management interface
- ✅ Content upload/management
- ✅ Virtual booth hosting (like Zoom webinar)
- ✅ Visitor queue management
- ✅ CRM integration tools

---

## 🏗️ Solution Architecture

### **3-Role Authentication System**

```
Login Screen
    ↓
Select Role:
├── 🎫 Attendee (In-Person)
│   ├── AR Navigation
│   ├── Badge Scanning
│   ├── Sponsor Booths (Physical)
│   ├── Session Attendance
│   └── Livestream Viewing
│
├── 💻 Virtual Attendee
│   ├── Livestream Hub (Main View)
│   ├── Virtual Booths (Video)
│   ├── Digital Networking
│   ├── Research Library
│   └── Virtual Gamification
│
└── 🏢 Sponsor/Exhibitor
    ├── Live Booth Dashboard
    ├── Visitor Analytics
    ├── Lead Management
    ├── Chat Interface
    └── Content Management
```

---

## 📋 Feature Matrix

| Feature | In-Person | Virtual | Sponsor |
|---------|-----------|---------|---------|
| **AR Navigation** | ✅ Full | ❌ N/A | ❌ N/A |
| **Session Livestream** | ✅ View | ✅ Primary | 📊 Monitor |
| **Badge Scanning** | ✅ Physical | ✅ Digital QR | 📊 View |
| **Sponsor Booths** | ✅ Physical AR | ✅ Video Call | 🎛️ Manage |
| **Networking** | ✅ In-Person | ✅ Video Chat | 💬 Chat |
| **Treasure Hunt** | ✅ AR-based | ✅ Virtual Quiz | ❌ N/A |
| **Research Posters** | ✅ AR Scan | ✅ PDF Access | ❌ N/A |
| **Real-time Chat** | ✅ Session | ✅ Session | ✅ Booth |
| **Analytics View** | ❌ No | ❌ No | ✅ Full |
| **Lead Capture** | 📝 Form | 📝 Form | 📊 Dashboard |

---

## 🎬 User Flows

### **Flow 1: Virtual Attendee Joins Keynote**

```
1. Login as "Virtual Attendee"
   ↓
2. Dashboard shows:
   ├── Live Now: "Opening Keynote - Dr. Smith"
   ├── 847 attendees (623 in-person, 224 virtual)
   └── Next: "5G Panel in 30 min"
   ↓
3. Click "Join Keynote"
   ↓
4. Split-screen view:
   ├── Left: Livestream iframe (full video)
   └── Right: Live interactions
       ├── Q&A feed (upvote questions)
       ├── Chat (attendees chatting)
       ├── Polls (live voting)
       └── Reactions (👏 ❤️ 💡)
   ↓
5. Attendee asks question via Q&A
   ↓
6. Question appears for moderator
   ↓
7. If answered: notification sent to attendee
```

### **Flow 2: Sponsor Monitors Booth Visitors**

```
1. Login as "Sponsor" (TechCorp 5G)
   ↓
2. Sponsor Dashboard shows:
   ├── Current Visitors: 12
   │   ├── 8 in-person (at physical booth)
   │   └── 4 virtual (waiting for video call)
   ├── Dwell time: 4.2 min average
   └── 3 new leads (hot: 2, warm: 1)
   ↓
3. Click "Virtual Visitors Queue"
   ↓
4. See list:
   ├── John Doe (waiting 2 min) - Video Call
   ├── Jane Smith (browsing content) - Watching video
   └── Mike Johnson (just joined) - Reading PDF
   ↓
5. Click "Start Video Call" with John
   ↓
6. Video window opens:
   ├── Video chat (like Zoom)
   ├── Screen sharing capability
   ├── Lead capture button
   └── Send resources button
   ↓
7. After call: "Capture Lead" form auto-fills
   ├── Name: John Doe
   ├── Engagement: 8 min video call
   ├── Lead Quality: HOT
   └── Notes field for sponsor
```

### **Flow 3: Hybrid Networking Session**

```
1. Session: "5G Networking Mixer"
   ├── 50 in-person attendees
   └── 30 virtual attendees
   ↓
2. In-person attendee scans badge
   ├── Profile shows: "🟢 In-Person"
   └── Location: "Hall A"
   ↓
3. Virtual attendee joins video room
   ├── Profile shows: "🔵 Virtual"
   └── Location: "Remote - USA"
   ↓
4. Both see same networking board:
   ├── All attendees (in-person + virtual)
   ├── Filter by: Industry, Interests, Location
   └── Connection method:
       ├── In-person: "Meet at booth A3"
       └── Virtual: "Start video call"
   ↓
5. In-person requests connection with virtual:
   ├── Virtual receives notification
   ├── Accepts: Video call starts
   └── Both profiles linked
```

---

## 🖥️ UI Components to Build

### 1. **Role Selection Screen**
```tsx
<RoleSelection>
  <RoleCard
    icon={<User />}
    title="In-Person Attendee"
    description="I'm physically at SATNAC 2025"
    features={["AR Navigation", "Badge Scanning", "Physical Booths"]}
  />

  <RoleCard
    icon={<Video />}
    title="Virtual Attendee"
    description="I'm joining remotely"
    features={["Livestream", "Virtual Booths", "Digital Networking"]}
  />

  <RoleCard
    icon={<Building />}
    title="Sponsor/Exhibitor"
    description="I'm representing a company"
    features={["Booth Management", "Analytics", "Lead Capture"]}
  />
</RoleSelection>
```

### 2. **Livestream Hub (Virtual Attendees)**
```tsx
<LivestreamHub>
  <MainContent>
    <IframeContainer>
      <iframe src={livestreamUrl} />
      <StreamControls>
        <QualitySelector />
        <FullscreenButton />
        <VolumeControl />
      </StreamControls>
    </IframeContainer>
  </MainContent>

  <Sidebar> {/* Teams-style */}
    <Tabs>
      <Tab name="Chat">
        <LiveChat messages={messages} />
        <ChatInput />
      </Tab>

      <Tab name="Q&A">
        <QuestionFeed>
          {questions.map(q => (
            <Question
              text={q.text}
              upvotes={q.upvotes}
              onUpvote={handleUpvote}
              answered={q.answered}
            />
          ))}
        </QuestionFeed>
        <AskQuestionButton />
      </Tab>

      <Tab name="Polls">
        <ActivePoll poll={currentPoll} />
        <PollResults />
      </Tab>

      <Tab name="Attendees">
        <AttendeeList>
          {attendees.map(a => (
            <AttendeeCard
              name={a.name}
              presence={a.presence} // "in-person" | "virtual"
              status={a.status} // "watching" | "away"
            />
          ))}
        </AttendeeList>
      </Tab>
    </Tabs>
  </Sidebar>
</LivestreamHub>
```

### 3. **Sponsor Live Dashboard**
```tsx
<SponsorLiveDashboard>
  <TopMetrics>
    <MetricCard
      title="Current Visitors"
      value={12}
      breakdown={[
        { label: "In-Person", value: 8, color: "green" },
        { label: "Virtual", value: 4, color: "blue" }
      ]}
    />
    <MetricCard title="Avg Dwell Time" value="4.2 min" />
    <MetricCard title="Leads Today" value={23} />
  </TopMetrics>

  <TwoColumnLayout>
    <VisitorQueue>
      <QueueHeader>Virtual Visitors Waiting</QueueHeader>
      {virtualVisitors.map(v => (
        <VisitorCard
          name={v.name}
          company={v.company}
          waitTime={v.waitTime}
          onStartCall={() => startVideoCall(v.id)}
        />
      ))}
    </VisitorQueue>

    <LiveActivity>
      <ActivityFeed>
        {activities.map(a => (
          <ActivityItem
            type={a.type} // "visit", "lead", "question"
            user={a.user}
            timestamp={a.timestamp}
            presence={a.presence} // "in-person" | "virtual"
          />
        ))}
      </ActivityFeed>
    </LiveActivity>
  </TwoColumnLayout>

  <ChatInterface>
    <ConversationList />
    <ActiveConversation />
  </ChatInterface>
</SponsorLiveDashboard>
```

### 4. **Virtual Booth Experience**
```tsx
<VirtualBooth sponsorName="TechCorp 5G">
  <BoothHero>
    <CompanyLogo />
    <BoothDescription />
    <ActionButtons>
      <RequestVideoCall /> {/* Joins queue */}
      <DownloadResources />
      <WatchDemoVideo />
    </ActionButtons>
  </BoothHero>

  <BoothContent>
    <Tabs>
      <Tab name="Overview">
        <ProductShowcase />
        <VideoPlayer src={demoVideo} />
      </Tab>

      <Tab name="Resources">
        <ResourceLibrary>
          <PDF title="Product Sheet" />
          <PDF title="Case Studies" />
          <Video title="Customer Testimonials" />
        </ResourceLibrary>
      </Tab>

      <Tab name="Live Demos">
        <ScheduledDemos>
          {demos.map(d => (
            <DemoCard
              time={d.time}
              title={d.title}
              speaker={d.speaker}
              onJoin={() => joinDemo(d.id)}
            />
          ))}
        </ScheduledDemos>
      </Tab>

      <Tab name="Chat">
        <BoothChat
          messages={messages}
          sponsorReps={onlineReps}
        />
      </Tab>
    </Tabs>
  </BoothContent>

  {/* If sponsor available */}
  {sponsorAvailable && (
    <FloatingCallButton onClick={requestVideoCall}>
      💬 Talk to a Rep
    </FloatingCallButton>
  )}
</VirtualBooth>
```

### 5. **Presence Indicators**
```tsx
<PresenceBadge type="in-person">
  <Icon>📍</Icon>
  <Text>In-Person</Text>
  <Location>Hall A</Location>
</PresenceBadge>

<PresenceBadge type="virtual">
  <Icon>💻</Icon>
  <Text>Virtual</Text>
  <Location>Remote - USA</Location>
</PresenceBadge>

<PresenceBadge type="sponsor">
  <Icon>🏢</Icon>
  <Text>Exhibitor</Text>
  <Company>TechCorp</Company>
</PresenceBadge>
```

---

## 🎮 Gamification for Virtual Attendees

Virtual attendees can't do physical treasure hunts, so create virtual alternatives:

### **Virtual Treasure Hunt:**
```
Instead of AR scanning:
├── Watch session livestreams (collect timestamp codes)
├── Visit virtual booths (get booth stamps)
├── Answer trivia questions (earn points)
├── Participate in polls (bonus points)
└── Complete profile (unlock achievements)

Rewards:
├── Digital badges
├── Leaderboard ranking
├── Prize drawings eligibility
└── Exclusive content access
```

---

## 🔄 Real-Time Sync Requirements

### **Technologies Needed:**

1. **WebSocket/Socket.io** for real-time:
   - Chat messages
   - Visitor presence
   - Live metrics updates
   - Q&A submissions

2. **WebRTC** for:
   - Video calls (sponsor-attendee)
   - Virtual networking sessions
   - Screen sharing

3. **Livestream Embedding**:
   - YouTube Live iframe
   - Vimeo Professional
   - Custom RTMP stream
   - Zoom Webinar embed

---

## 📊 Data Models

### **User Model (Extended):**
```typescript
interface User {
  id: string
  name: string
  email: string
  role: "in-person" | "virtual" | "sponsor"

  // Role-specific fields
  presence?: {
    type: "in-person" | "virtual"
    location?: string // "Hall A" or "Remote - USA"
    lastSeen: Date
    status: "active" | "away" | "offline"
  }

  sponsor?: {
    companyName: string
    boothId: string
    representatives: string[]
    availability: "available" | "busy" | "offline"
  }
}
```

### **Session Model:**
```typescript
interface Session {
  id: string
  title: string
  speaker: string
  startTime: Date
  endTime: Date
  location: string // "Hall A" or "Virtual"

  livestream?: {
    url: string
    platform: "youtube" | "vimeo" | "zoom"
    isLive: boolean
  }

  attendees: {
    inPerson: number
    virtual: number
    total: number
  }

  interactions: {
    chatMessages: ChatMessage[]
    questions: Question[]
    polls: Poll[]
  }
}
```

### **Booth Visit Model:**
```typescript
interface BoothVisit {
  id: string
  boothId: string
  userId: string
  visitType: "physical" | "virtual"
  startTime: Date
  endTime?: Date
  duration: number

  // Virtual-specific
  videoCallRequested?: boolean
  videoCallDuration?: number
  resourcesDownloaded?: string[]

  // Lead capture
  leadCaptured: boolean
  leadQuality?: "hot" | "warm" | "cool"
}
```

---

## 🎯 Implementation Priority

### **Phase 1: Multi-Role Auth** (Week 1)
- [ ] Role selection screen
- [ ] User role storage
- [ ] Role-based routing
- [ ] Role-based UI components

### **Phase 2: Virtual Attendee Experience** (Week 2)
- [ ] Livestream hub with iframe
- [ ] Teams-style sidebar (chat, Q&A, polls)
- [ ] Virtual booth experience
- [ ] Digital networking
- [ ] Virtual treasure hunt

### **Phase 3: Sponsor Dashboard Enhancement** (Week 3)
- [ ] Live visitor tracking (in-person vs virtual)
- [ ] Virtual visitor queue
- [ ] Video call interface
- [ ] Real-time chat with visitors
- [ ] Enhanced lead management

### **Phase 4: Hybrid Features** (Week 4)
- [ ] Cross-presence networking
- [ ] Unified attendee list
- [ ] Real-time sync (WebSockets)
- [ ] Presence indicators everywhere
- [ ] Seamless experience transitions

---

## 💡 Key Design Principles

1. **Presence Awareness**: Always show if someone is in-person or virtual
2. **Parity**: Virtual attendees shouldn't feel like second-class citizens
3. **Sponsor Value**: Both physical and virtual visitors count equally for ROI
4. **Seamless Transitions**: Easy to switch between livestream and booth visits
5. **Real-time Everything**: No delays in chat, metrics, or notifications

---

This design addresses ALL user types and creates a truly hybrid event experience! 🚀

# 🚪 Logout Functionality - Implementation Guide

## 📋 Overview

The SATNAC 2025 app now has **fully functional logout capabilities** for all three user types:
- ✅ **In-Person Attendees**
- ✅ **Virtual Attendees**
- ✅ **Sponsors/Exhibitors**

---

## 🎯 How to Access Logout

### **All User Types:**

1. **Click on your profile avatar/name** in the top-right corner of the header
2. A **popover menu** will appear showing:
   - Your profile picture
   - Your name (e.g., "Demo User")
   - Your email address
   - Your role badge (color-coded: Green/Blue/Purple)
   - Your location/presence information
   - Achievement badges
3. Scroll to the bottom of the popover
4. Click the **red "Sign Out" button** with AR glow effect

---

## 🎨 Visual Design

### **Profile Button in Header:**
- Shows avatar with role-specific color
- Displays user name (or "Demo User")
- Ring effect around avatar
- Hover state for better UX

### **Logout Button:**
- **Red destructive variant** for clear action indication
- **AR glow effect** to make it stand out
- **LogOut icon** (exit door) for visual clarity
- **Hover scale animation** (105%) for interactivity
- Full-width button for easy clicking

### **Role-Specific Colors:**
- **In-Person**: Green (`bg-green-500`)
- **Virtual**: Blue (`bg-blue-500`)
- **Sponsor**: Purple (`bg-purple-500`)

---

## 🔧 Technical Implementation

### **State Management:**

```typescript
const handleLogout = () => {
  setIsAuthenticated(false)    // Clear authentication status
  setUser(null)                 // Clear user data
  setUserRole(null)             // Clear selected role
  setShowRoleSelection(false)   // Reset role selection flow
}
```

**What Happens on Logout:**
1. User is immediately de-authenticated
2. All user data is cleared from state
3. User role is reset to null
4. App returns to **login screen**
5. User can log in again and select a new role

---

## 📍 Where Logout is Available

### **1. In-Person Attendee Dashboard**
- **Header**: Top-right corner (always visible)
- **Profile Tab**: Full profile view with logout button

### **2. Virtual Attendee Dashboard**
- **Header**: Top-right corner (always visible)

### **3. Sponsor Dashboard**
- **Header**: Top-right corner (always visible)
- Also accessible from `/sponsor-roi` analytics portal

---

## 🎭 User Profile Popover Features

### **Information Displayed:**
1. **Avatar**: Large profile picture with role-colored background
2. **Name**: User's full name
3. **Email**: User's email address
4. **Role Badge**: Color-coded role indicator (In-Person/Virtual/Sponsor)
5. **Company**: Organization name (if provided)
6. **Location**: Current location/presence info
   - In-Person: "SATNAC 2025 Venue"
   - Virtual: "Remote"
7. **Badges**: Achievement badges ("AR Pioneer", "Networker")

### **Actions Available:**
1. **Show AR Badge** (In-Person & Virtual only):
   - Displays QR code for AR networking
   - Can be scanned by other attendees
   - Toggle to show/hide

2. **Sign Out**:
   - Logs user out completely
   - Returns to login screen
   - Clears all session data

---

## 🔄 Logout Flow

```
User clicks avatar/name
   ↓
Popover opens with profile info
   ↓
User scrolls to bottom
   ↓
User clicks "Sign Out" button
   ↓
handleLogout() function executes
   ↓
State is cleared:
  - isAuthenticated = false
  - user = null
  - userRole = null
  - showRoleSelection = false
   ↓
App re-renders
   ↓
Login screen appears
   ↓
User can log in again
```

---

## ✨ Enhanced Features

### **1. Role-Specific Styling**
- Avatar background color matches user role
- Badge shows role type with icon
- Consistent color scheme throughout

### **2. Presence Information**
- Shows where user is attending from
- Location updates based on role
- Status indicators for engagement

### **3. AR Badge Display**
- Only shown for In-Person and Virtual attendees
- Sponsors don't see AR Badge option (not needed for analytics view)
- QR code for easy networking

### **4. Responsive Design**
- User name hidden on mobile (shows only avatar)
- Popover adapts to screen size
- Touch-optimized buttons

---

## 🧪 Testing Checklist

### **Test Logout for In-Person Attendee:**
- [ ] Login with any credentials
- [ ] Select "In-Person Attendee" role
- [ ] Navigate to any AR feature
- [ ] Click avatar in top-right
- [ ] Verify profile info displays correctly
- [ ] Verify "In-Person Attendee" badge is green
- [ ] Click "Sign Out" button
- [ ] Verify you return to login screen
- [ ] Verify you can log in again

### **Test Logout for Virtual Attendee:**
- [ ] Login with any credentials
- [ ] Select "Virtual Attendee" role
- [ ] View virtual dashboard
- [ ] Click avatar in top-right
- [ ] Verify profile info displays correctly
- [ ] Verify "Virtual Attendee" badge is blue
- [ ] Click "Sign Out" button
- [ ] Verify you return to login screen

### **Test Logout for Sponsor:**
- [ ] Login with any credentials
- [ ] Select "Sponsor/Exhibitor" role
- [ ] View sponsor dashboard
- [ ] Click avatar in top-right
- [ ] Verify profile info displays correctly
- [ ] Verify "Sponsor/Exhibitor" badge is purple
- [ ] Verify AR Badge option is NOT shown (sponsors don't need it)
- [ ] Click "Sign Out" button
- [ ] Verify you return to login screen

### **Test from Sponsor ROI Portal:**
- [ ] Login as sponsor
- [ ] Click "Open Sponsor Dashboard" to go to /sponsor-roi
- [ ] Click avatar in header
- [ ] Click "Sign Out"
- [ ] Verify logout works from analytics portal

---

## 🎯 Key Code Locations

### **Main Logout Handler:**
- **File**: `app/page.tsx`
- **Lines**: 45-50
- **Function**: `handleLogout()`

### **UserProfile Component:**
- **File**: `components/user-profile.tsx`
- **Logout Button**: Lines 105-112
- **Role Badge Logic**: Lines 20-33
- **Profile Display**: Lines 35-118

### **Usage in Dashboards:**
- **In-Person**: `app/page.tsx` lines 404, 510
- **Virtual**: `app/page.tsx` line 267
- **Sponsor**: `app/page.tsx` line 218

---

## 🔒 Security Notes

### **What is Cleared on Logout:**
✅ Authentication status
✅ User data object
✅ Selected user role
✅ Role selection state

### **What Persists (By Design):**
- Service Worker cache (for offline functionality)
- PWA installation state
- Browser localStorage (for analytics tracking)

**Note**: This is a POC with simulated authentication. In production, you would also:
- Clear JWT tokens from localStorage/cookies
- Invalidate session on server
- Clear any sensitive cached data
- Redirect to logout endpoint

---

## 📱 Mobile Experience

- Avatar is always visible
- User name hidden on small screens
- Popover opens smoothly on tap
- Large touch targets for easy clicking
- Logout button full-width for accessibility

---

## 🎉 Summary

The logout functionality is **fully implemented and working** for all user types:

✅ **Easy to Find**: Avatar/name in top-right corner of every screen
✅ **Clear Action**: Red "Sign Out" button with icon
✅ **Visual Feedback**: AR glow effect and hover animation
✅ **Complete Reset**: Clears all state and returns to login
✅ **Role-Aware**: Shows appropriate role badge and information
✅ **Accessible**: Large buttons, clear labels, mobile-optimized

**Users can logout from anywhere in the app with just 2 clicks:**
1. Click avatar/name
2. Click "Sign Out"

---

**Built for SATNAC 2025 - Secure, Simple, User-Friendly** 🚪✨

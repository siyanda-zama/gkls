# 📱 Mobile Testing Guide for SATNAC 2025 AR App

## ✅ Server is Running!

Your HTTPS development server is now running at:
- **Desktop**: https://localhost:3000
- **Mobile**: https://192.168.0.104:3000

## 🔒 Certificate Warning (Expected!)

When you first access the app, you'll see a certificate warning. This is **NORMAL** and expected because we're using a self-signed certificate.

### On Desktop (Testing First)

1. **Open Chrome or Safari**
2. Go to: `https://localhost:3000`
3. You'll see a warning: "Your connection is not private"
4. **Click "Advanced"** (Chrome) or "Show Details" (Safari)
5. **Click "Proceed to localhost (unsafe)"** or "Visit this website"
6. The app should load!

### Certificate Warnings by Browser:

**Chrome**:
- Warning: "NET::ERR_CERT_INVALID"
- Click: "Advanced" → "Proceed to localhost (unsafe)"

**Safari**:
- Warning: "This Connection Is Not Private"
- Click: "Show Details" → "Visit this Website"

**Firefox**:
- Click: "Advanced" → "Accept the Risk and Continue"

## 📱 Testing on Your Phone

### Step 1: Ensure Same WiFi Network
Make sure your phone is on the **same WiFi network** as your computer.

### Step 2: Access the App

#### On iPhone (iOS)

1. **Open Safari** (must use Safari for PWA features!)
2. Go to: `https://192.168.0.104:3000`
3. You'll see a certificate warning
4. Tap **"Show Details"**
5. Tap **"visit this website"**
6. Tap **"Visit Website"** again to confirm

#### On Android

1. **Open Chrome**
2. Go to: `https://192.168.0.104:3000`
3. You'll see "Your connection is not private"
4. Tap **"Advanced"**
5. Tap **"Proceed to 192.168.0.104 (unsafe)"**

### Step 3: Accept Certificate (One-Time Setup)

For better experience on iOS, you can trust the certificate:

1. Go to **Settings → General → VPN & Device Management**
2. Under "CONFIGURATION PROFILE", tap on **"mkcert ..."**
3. Tap **"Install"** and enter your passcode
4. Tap **"Install"** again to confirm
5. Go to **Settings → General → About → Certificate Trust Settings**
6. Enable **"mkcert ..."** under "ENABLE FULL TRUST"

(This is optional but removes the warning!)

## 🎯 What to Test on Mobile

### 1. PWA Install Prompt
- Wait 30 seconds after the page loads
- You should see an install prompt in the bottom-right corner
- Tap **"Install App"** to install as PWA

### 2. Alternative PWA Install (iOS)

**Safari on iPhone:**
1. Tap the **Share** button (box with arrow)
2. Scroll down and tap **"Add to Home Screen"**
3. Name it "SATNAC 2025"
4. Tap **"Add"**
5. The app icon appears on your home screen!
6. Open it - it runs as a standalone app!

**Chrome on Android:**
1. Tap the **⋮** menu (three dots)
2. Tap **"Add to Home screen"** or **"Install app"**
3. Confirm installation
4. App appears on home screen

### 3. AR Camera Features

After logging in:
1. Go to **"AR Nav"** tab
2. Tap **"Launch AR Camera"**
3. Allow camera permissions
4. You should see:
   - Live camera feed
   - Floating AR location markers
   - "AR Mode Active" badge

### 4. QR Code Scanner

In the **"Network"** tab:
1. Tap **"Scan Badge"** (if available)
2. Allow camera permissions
3. Test with any QR code
4. The scanner should detect it!

### 5. Offline Mode

After installing as PWA:
1. Enable **Airplane Mode** on your phone
2. Open the app from home screen
3. You should still see cached content!
4. Try navigating - offline page appears for new routes

### 6. Engagement Tracking

1. Use the app for 3+ minutes
2. Interact with different features
3. The system tracks your engagement time automatically
4. All data is stored in IndexedDB

### 7. Social Sharing

1. Find a share button (in experiences)
2. On mobile, native share sheet should appear!
3. Share to any app on your phone

## 🐛 Troubleshooting

### Issue: Can't Connect from Phone

**Solution:**
```bash
# Check if both devices are on same WiFi
# Get your computer's IP again:
ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1

# Try the IP address shown
# Example: https://192.168.0.104:3000
```

### Issue: Certificate Error Won't Go Away

**Solution 1** (iOS): Follow the certificate trust steps above

**Solution 2** (Android):
- Tap "Advanced" → "Proceed" each time
- Certificate is valid for 3 years!

**Solution 3** (Both):
- Just accept the warning - PWA features still work!

### Issue: Service Worker Not Registering

**Solution:**
1. Open mobile browser DevTools (if available)
2. Or check desktop: Chrome DevTools → Application → Service Workers
3. Make sure HTTPS is working (lock icon in address bar)

### Issue: Camera Not Working

**Solution:**
- Allow camera permissions when prompted
- If denied, go to phone Settings → Safari/Chrome → Camera → Allow
- HTTPS is required for camera access (✅ already set up!)

### Issue: PWA Install Prompt Not Showing

**Solution:**
- Wait 30 seconds after page load
- Try the manual install method (Share → Add to Home Screen)
- Check if already installed (look for app icon)

## 🎨 What You Should See

### Desktop Experience
![Desktop View]
- SATNAC logo in header
- Dark theme with blue accents
- Authentication form on landing page
- 7 tabs after login
- PWA install prompt after 30 seconds

### Mobile Experience
![Mobile View]
- Responsive layout
- Touch-friendly buttons
- Smooth animations
- Hamburger menu (if screen is small)
- Full-screen when installed as PWA

## 📊 Test PWA Features

### Check Service Worker
**Desktop Chrome:**
1. Open DevTools (F12)
2. Application tab → Service Workers
3. Should see: "activated and is running"

**Mobile Chrome:**
1. Chrome menu → More tools → Developer tools
2. Or use desktop Chrome remote debugging

### Check Offline Cache
**Desktop/Mobile:**
1. DevTools → Application → Cache Storage
2. Should see: "satnac-2025-v1"
3. Contains cached assets

### Check Analytics Storage
**Desktop/Mobile:**
1. DevTools → Application → IndexedDB
2. Should see: "satnac-analytics-db"
3. Contains engagement metrics

## 🎉 Success Checklist

Test these features on your phone:

- [ ] App loads with HTTPS (lock icon visible)
- [ ] No TypeScript/build errors
- [ ] SATNAC logo visible in header
- [ ] Login/authentication works
- [ ] All 7 tabs are accessible
- [ ] AR Navigation camera works
- [ ] Service worker registers (check DevTools)
- [ ] PWA install prompt appears
- [ ] Can install to home screen
- [ ] Opens as standalone app (no browser UI)
- [ ] Works offline (after installation)
- [ ] Camera permissions work for AR
- [ ] QR scanner works (if tested)
- [ ] Share button shows native share sheet
- [ ] Engagement tracking saves to IndexedDB

## 📸 Testing Screenshots

### To Share Your Progress:
1. Take screenshots of:
   - Landing page
   - PWA install prompt
   - App icon on home screen
   - AR camera in action
   - Offline mode working
   - Analytics dashboard

2. Test on multiple devices if possible:
   - iPhone (iOS 14+)
   - Android (Chrome 90+)
   - iPad
   - Different screen sizes

## 🔄 Restart Server (If Needed)

If you need to restart the server:

```bash
# Stop current server
# (Press Ctrl+C in the terminal where it's running)

# Start again
npm run dev:https

# Or to see more logs:
NODE_ENV=development npm run dev:https
```

## 📞 Network Details

Your current setup:
- **Computer IP**: 192.168.0.104
- **Port**: 3000
- **Desktop URL**: https://localhost:3000
- **Mobile URL**: https://192.168.0.104:3000

## 🎯 Advanced Testing

### Test Different Scenarios:

1. **New User Journey**
   - Clear app data
   - Test registration/login
   - Track time to first engagement

2. **Returning User**
   - Open app after closing
   - Check if data persists
   - Test offline → online sync

3. **Network Conditions**
   - Test on 4G/5G (using phone data)
   - Test on slow WiFi
   - Toggle airplane mode

4. **Different Browsers**
   - Safari (iOS)
   - Chrome (Android)
   - Samsung Internet (Android)
   - Firefox (both)

## 📈 Monitor Performance

### Desktop:
1. Chrome DevTools → Lighthouse
2. Run PWA audit
3. Check scores for:
   - PWA compliance
   - Performance
   - Accessibility

### Mobile:
1. Chrome Remote Debugging
2. Connect phone via USB
3. Inspect mobile browser
4. Run Lighthouse audit

## 🎊 Enjoy Testing!

You're now testing a world-class PWA with:
- ✅ HTTPS encryption
- ✅ Service worker for offline support
- ✅ AR camera features
- ✅ Real-time analytics
- ✅ Native app experience
- ✅ Cross-device sync ready

Have fun exploring all the features! 🚀

---

**Questions?**
- Check PWA-IMPLEMENTATION.md for detailed docs
- Check QUICK-START.md for setup help
- Browser console for debug logs

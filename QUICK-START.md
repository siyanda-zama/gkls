# SATNAC 2025 - Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Step 3: Test PWA Features

#### Option A: Local HTTPS (Recommended)
PWA features require HTTPS. Use one of these methods:

**Method 1: Using mkcert (easiest)**
```bash
# Install mkcert
brew install mkcert  # macOS
# or
choco install mkcert  # Windows

# Create local SSL certificate
mkcert -install
mkcert localhost

# Update package.json script to use HTTPS
```

**Method 2: Deploy to Vercel (instant HTTPS)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts to deploy
```

#### Option B: Test Without HTTPS
Some PWA features won't work without HTTPS, but you can still:
- View the UI and components
- Test functionality (without service worker)
- Use Chrome's "Simulate service worker" in DevTools

## ✅ What You Should See

### 1. Landing Page
- SATNAC logo at the top
- Dark theme with blue accents
- Authentication form
- 5 feature cards (AR Nav, Live Streaming, Networking, Research, Experiences)

### 2. After Login
- PWA install prompt (after 30 seconds)
- 7 tabs in header
- SATNAC logo in top-left
- User profile in top-right

### 3. PWA Features (with HTTPS)
- Install button in browser
- Works offline after installation
- Push notification support
- Appears as standalone app

## 🧪 Testing Checklist

- [ ] App loads without errors
- [ ] SATNAC logo visible in header
- [ ] Authentication form works
- [ ] All tabs are accessible
- [ ] AR Navigation tab shows camera button
- [ ] Service worker registers (check DevTools → Application)
- [ ] PWA install prompt appears after 30 seconds
- [ ] Offline page works (disconnect internet)
- [ ] Analytics dashboard shows metrics (if data available)

## 📱 Mobile Testing

### iOS
1. Open in Safari
2. Tap Share button
3. Select "Add to Home Screen"
4. App opens in standalone mode

### Android
1. Open in Chrome
2. Install banner appears (or menu → "Install app")
3. App installs as WebAPK
4. Opens like a native app

## 🎯 Key Features to Test

### AR Navigation
- Click "Launch AR Camera" button
- Allow camera permissions
- See floating AR markers on video feed
- Click location cards to navigate

### Networking
- Visit "Network" tab
- Scan badges with QR scanner
- Collect tokens (47 starting balance)
- View achievements

### Experiences
- Browse sponsor booths
- Collect treasure hunt items (4 total)
- Try thematic experiences (6G Zone, etc.)

### Sharing
- Look for share buttons
- Test on mobile for native share
- Test link copying on desktop

## 🔧 Common Issues

### Issue: Service Worker Won't Register
**Solution:** Must use HTTPS or localhost

### Issue: PWA Install Prompt Not Showing
**Solution:**
- Wait 30 seconds after page load
- Check if already installed
- Clear site data and try again

### Issue: Camera Not Working
**Solution:**
- Check browser permissions
- Use HTTPS (required for camera access)
- Try different browser

### Issue: Build Errors
**Solution:**
```bash
# Clear cache
rm -rf .next node_modules package-lock.json

# Reinstall
npm install

# Rebuild
npm run build
```

## 📊 View Analytics

1. Open browser DevTools (F12)
2. Go to Application tab
3. Click IndexedDB → satnac-analytics-db
4. View stored metrics and events

## 🎨 Customization

### Change Theme Colors
Edit `app/globals.css`:
```css
--primary: oklch(0.55 0.18 220); /* SATNAC blue */
```

### Update Logo
Replace `public/satnac-logo.png` with your logo

### Modify PWA Settings
Edit `public/manifest.json`

## 🚢 Production Build

```bash
# Build for production
npm run build

# Test production build locally
npm start

# Deploy to Vercel
vercel --prod
```

## 📈 Monitoring ROI

### Real-time Metrics
- Total visitors
- Engagement time
- Sponsor interactions
- Lead conversion rate
- Cost per lead

### Access Dashboard
Navigate to any analytics view in the app to see real-time metrics.

## 🆘 Need Help?

1. Check `PWA-IMPLEMENTATION.md` for detailed docs
2. Review browser console for errors
3. Test in incognito mode to rule out cache issues
4. Ensure all dependencies are installed

## 🎉 You're Ready!

Your SATNAC 2025 AR Conference Companion is now set up with:
- ✅ PWA capabilities
- ✅ Offline support
- ✅ AR features
- ✅ ROI tracking
- ✅ Social sharing
- ✅ Analytics dashboard

Enjoy building the future of conference experiences! 🚀

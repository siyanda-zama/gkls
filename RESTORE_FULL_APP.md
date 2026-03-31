# 🔄 GKLS Full Application Restoration Guide

This document explains how to restore the complete GKLS hybrid event platform with all features (AR, analytics, payments, dashboards, etc.) from the current MVP registration-only version.

---

## 📋 Table of Contents
1. [Overview](#overview)
2. [What Was Changed](#what-was-changed)
3. [Restoration Steps](#restoration-steps)
4. [Quick Restoration (Git-based)](#quick-restoration-git-based)
5. [Manual Restoration](#manual-restoration)
6. [Post-Restoration Checklist](#post-restoration-checklist)

---

## Overview

**Current State**: Registration-only MVP
- Single registration form on homepage
- Staff portal with registration management
- Admin dashboard with basic analytics
- Local JSON database storage

**Full Application**: Complete hybrid event platform
- Multi-role authentication system (Organizer, Staff, Volunteer, Attendee)
- AR Navigation and Experiences
- Live streaming integration
- Advanced analytics dashboards
- Networking features
- Post-event analytics
- And much more...

---

## What Was Changed

### Files Modified:
1. **`app/page.tsx`** - Replaced full multi-role dashboard with registration form
2. **`app/staff/page.tsx`** - Created new staff portal (replace with original staff dashboard)
3. **`app/admin/page.tsx`** - Created new admin dashboard (replace with original organizer dashboard)

### Files Added:
1. **`lib/db.ts`** - Local JSON database handler
2. **`data/registrations.json`** - Registration data storage
3. **`app/api/register/route.ts`** - Registration API endpoint
4. **`app/api/registrations/route.ts`** - Data retrieval API endpoint

### Files Not Modified (Still Available):
- All component files in `/components/`
- All AR-related components
- Analytics dashboards
- User profile components
- Role selection components
- Auth form components
- And all other original features

---

## Restoration Steps

### Option 1: Quick Restoration (Git-based) ⚡

**Prerequisites**:
- Original code was committed to git before MVP changes
- You have access to git history

**Steps**:

```bash
# 1. View commit history to find the original commit
git log --oneline

# 2. Find the commit BEFORE the MVP refactor
# Look for commit message: "Refactor: MVP registration-only system with local JSON storage"
# The commit BEFORE that is your original full app

# 3. Create a new branch from the original commit
git checkout -b restore-full-app <commit-hash-before-mvp>

# 4. Or if you want to restore on current branch (⚠️ be careful)
git reset --hard <commit-hash-before-mvp>

# 5. Reinstall dependencies if needed
npm install

# 6. Run the restored app
npm run dev
```

**Example**:
```bash
# If the commit before MVP was "e14b03e"
git checkout -b restore-full-app e14b03e
npm install
npm run dev
```

---

### Option 2: Manual Restoration 🔧

If you can't use git, you can manually restore by reverting specific files:

#### Step 1: Restore Homepage (`app/page.tsx`)

The original `app/page.tsx` contained:
- Role-based authentication flow
- Multi-dashboard rendering based on user role
- Integration with all dashboard components

**What you need**:
1. Import all dashboard components (OrganizerDashboard, StaffDashboard, VolunteerDashboard, AttendeeDashboard)
2. Import AuthForm and RoleSelection components
3. Add state management for user roles
4. Conditional rendering based on authentication and selected role

**Key Structure**:
```typescript
export default function HomePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [userRole, setUserRole] = useState<UserRole | null>(null)
  const [showRoleSelection, setShowRoleSelection] = useState(false)

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return <AuthForm onAuthSuccess={handleAuthSuccess} />
  }

  // Show role selection if authenticated but no role
  if (showRoleSelection) {
    return <RoleSelection onRoleSelect={handleRoleSelect} />
  }

  // Render appropriate dashboard based on role
  if (userRole === "organizer") {
    return <OrganizerDashboard ... />
  }
  // ... etc for other roles
}
```

#### Step 2: Restore Original Dashboard Components

The full app had separate dashboard files in `/components/`:
- `organizer-dashboard.tsx`
- `organizer-live-dashboard.tsx`
- `post-event-analytics.tsx`
- `staff-dashboard.tsx`
- `volunteer-dashboard.tsx`
- `attendee-dashboard.tsx`

**These files still exist!** They just aren't being used. The current `/app/staff/page.tsx` and `/app/admin/page.tsx` are custom MVP pages.

To restore:
1. Delete current `/app/staff/page.tsx`
2. Delete current `/app/admin/page.tsx`
3. The original logic is in the main `app/page.tsx` file - restore that file's content

#### Step 3: Remove MVP-specific Files (Optional)

If you want a clean restoration, you can remove:
```bash
rm -rf app/api/register
rm -rf app/api/registrations
rm lib/db.ts
rm -rf data/
```

---

## Quick Restoration (Git-based)

### Using Git Stash (If you want to save current work)

```bash
# Save current MVP changes
git stash save "MVP registration system - temporary"

# Checkout original version
git checkout <original-commit-hash>

# Later, to get MVP back:
git stash pop
```

### Using Git Cherry-pick (If you want specific commits)

```bash
# Create new branch from original
git checkout -b full-app <original-commit-hash>

# Cherry-pick specific features from MVP if needed
git cherry-pick <mvp-commit-hash>
```

---

## Post-Restoration Checklist

After restoring, verify these work:

### ✅ Authentication System
- [ ] Login form appears on homepage
- [ ] Registration form works
- [ ] Demo credentials work (demo@gkls2025.com / demo123)

### ✅ Role Selection
- [ ] Role selection screen appears after login
- [ ] All 4 roles are selectable (Organizer, Staff, Volunteer, Attendee)

### ✅ Dashboards
- [ ] Organizer dashboard loads with all sections
- [ ] Staff dashboard shows event coordination tools
- [ ] Volunteer dashboard shows tasks
- [ ] Attendee dashboard shows event features

### ✅ Features
- [ ] AR Navigation components load
- [ ] Livestream integration works
- [ ] Analytics dashboards render
- [ ] Networking features accessible

### ✅ Dependencies
- [ ] All npm packages installed
- [ ] No TypeScript errors
- [ ] App runs without crashes

---

## Troubleshooting

### Issue: "Module not found" errors
**Solution**: Run `npm install` to ensure all dependencies are installed

### Issue: TypeScript errors
**Solution**: The full app may have used different types. Check that all component imports are correct.

### Issue: Styling looks different
**Solution**: Ensure `globals.css` hasn't been modified. The full app used the same Tailwind setup.

### Issue: Features not working
**Solution**: Check browser console for errors. Ensure all environment variables are set if external services were used.

---

## Git Commands Quick Reference

```bash
# View commit history
git log --oneline --graph --all

# View specific commit
git show <commit-hash>

# List all branches
git branch -a

# Create and switch to new branch from specific commit
git checkout -b branch-name <commit-hash>

# Discard local changes and restore from commit
git reset --hard <commit-hash>

# View file from specific commit without checking out
git show <commit-hash>:path/to/file

# Compare current files with specific commit
git diff <commit-hash>

# Restore single file from commit
git checkout <commit-hash> -- path/to/file
```

---

## Important Git Commit References

When this MVP was created, the commit structure was:

```
e14b03e - Initial commit: SATNAC hybrid event platform (FULL APP)
    ↓
ae76c0d - Refactor: MVP registration-only system (CURRENT MVP)
```

**To restore full app**: Use commit `e14b03e` or the commit hash shown in your git log before the MVP refactor.

---

## Alternative: Keep Both Versions

If you want to keep both the MVP and full version:

### Option A: Use Branches
```bash
# Keep MVP on 'mvp' branch
git branch mvp

# Restore full app on 'main' or 'full-app' branch
git checkout -b full-app <original-commit-hash>

# Switch between versions
git checkout mvp      # For MVP
git checkout full-app # For full version
```

### Option B: Use Feature Flags
Add environment variable to toggle features:
```typescript
// .env.local
NEXT_PUBLIC_MVP_MODE=true

// In code
const isMVP = process.env.NEXT_PUBLIC_MVP_MODE === 'true'

if (isMVP) {
  return <RegistrationOnlyHomepage />
} else {
  return <FullAppHomepage />
}
```

---

## Support

If you encounter issues during restoration:
1. Check the commit history: `git log`
2. View original files: `git show <commit>:path/to/file`
3. Create a backup before attempting restoration
4. Test in a separate branch first

---

**Last Updated**: 2026-03-31
**MVP Version**: v1.0
**Full App Version**: As of commit e14b03e

---

## Emergency Restoration Command

If you just want to quickly restore and don't care about losing current changes:

```bash
# ⚠️ WARNING: This will DELETE all current changes!
git reset --hard e14b03e
npm install
npm run dev
```

Replace `e14b03e` with your actual original commit hash.

---

## Contact

For questions about restoration or if you need help:
- Review git history for the exact state before MVP
- Check commit messages for clues
- Use `git diff` to compare versions

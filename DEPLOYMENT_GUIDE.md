# GameNest Repository Setup Guide

## 📋 Steps to Create New GameNest Repository

### 1. Create a New GitHub Repository

- Go to [github.com/new](https://github.com/new)
- Repository name: **GameNest**
- Description: "🎮 Pick your game. Start your run. A mobile-first puzzle arcade built with Expo + React Native."
- Make it **Public** (for APK access from Actions)
- Skip initializing with README (we have one)
- Click **Create repository**

### 2. Update Local Repository Remote

```bash
cd c:\Users\aksha\matiks-ui

# Update the remote URL to your new GameNest repo
git remote set-url origin https://github.com/YOUR_USERNAME/GameNest.git

# Verify the new remote
git remote -v

# Commit any pending changes
git add -A
git commit -m "GameNest: Complete game flow, landing page, results screen, and branding"

# Push to new repo
git branch -M main
git push -u origin main
```

### 3. Enable GitHub Actions

- Go to your GameNest repo → **Settings** → **Actions** → **General**
- Under "Actions permissions", select **"Allow all actions and reusable workflows"**
- Click **Save**

### 4. Set Up EAS for APK Builds (Optional but Recommended)

If you want automated APK builds via GitHub Actions:

#### a. Create EAS Account

```bash
eas login
# Follow prompts to sign in / create account
```

#### b. Link Project to EAS

```bash
eas project:create --platform android
# This will update eas.json with your project ID
```

#### c. Add EAS Token to GitHub Secrets

1. Generate EAS token:
   ```bash
   eas token:create
   ```
2. Go to GitHub repo → **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
   - Name: `EAS_TOKEN`
   - Value: Paste your EAS token
4. Click **Add secret**

### 5. Trigger APK Build

After pushing to GitHub:

- Go to your repo → **Actions** tab
- The "Build APK" workflow will automatically trigger
- Wait for the build to complete (~10-15 minutes)
- Download APK from **Artifacts** or **Releases**

---

## 📱 APK Access Methods

### Method 1: Download from GitHub Actions (Every Build)

1. Go to repo → **Actions** tab
2. Click the latest successful build run
3. Scroll to **Artifacts** section
4. Download `gamenest-apk` ZIP file
5. Extract and install APK on Android device

### Method 2: Download from GitHub Releases (Tagged Builds)

After each push to `main`:

1. Go to repo → **Releases** tab
2. Download the APK from the latest release
3. Install on Android device

### Method 3: Direct APK Share

After build completes:

```bash
# Get the artifact URL (GitHub provides direct download links)
# Share this link:
# https://github.com/YOUR_USERNAME/GameNest/actions/runs/JOB_ID/attempts/1
```

---

## 🚀 First Push to New Repo

```bash
cd c:\Users\aksha\matiks-ui

# Stage all changes
git add -A

# Commit with descriptive message
git commit -m "Initial GameNest: Pick your game. Start your run.

- 🎮 5 mini-games (Sudoku, Tango, Queens, Pinpoint, Crossclimb)
- 🎬 Animated results screen with score reveal & combo badge
- 🏠 Landing page with game cards
- ⏱️ Timer-based gameplay with real-time scoring
- 🌈 Cohesive GameNest branding throughout"

# Push to new repo main branch
git branch -M main
git push -u origin main
```

---

## ✅ Verify Everything Works

After pushing:

1. ✅ Code is on GitHub in new GameNest repo
2. ✅ README displays with GameNest branding & tagline
3. ✅ GitHub Actions workflow runs automatically
4. ✅ APK builds and appears in Artifacts
5. ✅ Release is created with downloadable APK

---

## 🎯 APK Download Links (After Build Completes)

Once workflow finishes:

- **Actions Artifact**: `https://github.com/YOUR_USERNAME/GameNest/actions/runs/[RUN_ID]`
- **Release Download**: `https://github.com/YOUR_USERNAME/GameNest/releases/download/v[BUILD_NUM]/gamenest-apk.apk`

---

## 📝 Notes

- Replace `YOUR_USERNAME` with your actual GitHub username
- APK artifacts are retained for 30 days on GitHub
- Builds trigger automatically on every push to `main`
- For manual builds, go to Actions → Build APK → Run workflow

---

**GameNest** - Pick your game. Start your run. 🎮✨

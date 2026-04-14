# 🎮 GameNest

✨ **GameNest** is a mobile-first puzzle arcade built with **Expo + React Native**, crafted to deliver a smooth, engaging, and game-like experience with multiple mini-games and a rich animated results system.

> 🚀 **Pick your game. Start your run.**

🔗 Download APK:  
https://expo.dev/accounts/akshayasomu14/projects/matiks-ui/builds/009f3b82-68be-4544-acc4-082a06ffcbb8

---

## 🌟 Overview

GameNest combines a collection of interactive mini-games into one seamless experience.
Each session flows naturally into a visually rich **animated results screen**, highlighting performance through motion, feedback, and progression.

---

## 🚀 Features

### 🎯 Core Experience

- 🏠 Branded landing page with game-first navigation
- 🎮 Dedicated screens for each game
- ⚡ Smooth transitions and interactions

### 🎮 Gameplay System

- ⏱ Timer-based gameplay
- 📊 Real-time score tracking
- ✅ Round completion detection (success / timeout)
- 🔁 Automatic navigation to results screen

### 🎬 Animated Results Experience

- 🔢 Score reveal with smooth progression
- 🔥 Combo streak badge with pulse animation
- 🏆 Rank reveal with staggered entry
- 🟧 Swipeable insight cards
- 🎉 Confetti burst on completion

---

## 🧩 Included Games

- 🧠 **Mini Sudoku** → 4×4 editable grid puzzle
- 🎨 **Tango** → pattern-matching board game
- ♟ **Queens** → place queens without conflicts
- 🎯 **Pinpoint** → tap accuracy & reaction challenge
- 🧗 **Crossclimb** → ladder-style number puzzle

---

## 🔁 Game Flow

```text
🏠 Landing → 🎮 Select Game → ▶ Play → ✅ Complete → 🎬 Results
```

1. Open GameNest landing page
2. Choose a game from the carousel
3. Play with timer and score progression
4. Complete round (success or timeout)
5. Experience animated results

---

## 🧠 Architecture

```txt
app/
  index.tsx            # 🏠 Landing page
  games/[id].tsx       # 🎮 Dynamic game routes
  results.tsx          # 🎬 Results route
  _layout.tsx          # ⚙️ Router config

screens/
  ResultScreen.tsx     # ✨ Animated results UI

components/
  game/
    GameHeader.tsx     # 🧩 Header
    Timer.tsx          # ⏱ Timer
    GridCell.tsx       # 🔲 Grid cell
    ScoreDisplay.tsx   # 📊 Score UI
```

---

## ⚙️ Tech Stack

- ⚡ **Expo SDK 54**
- ⚛️ **React 19**
- 📱 **React Native 0.81**
- 🧭 **Expo Router**
- 🎬 **React Native Reanimated**
- 🌈 **Expo Linear Gradient**
- 🔷 **React Native SVG**

---

## ▶️ Run Locally

### 📦 Install dependencies

```bash
npm install
```

### 🚀 Start development server

```bash
npm run start
```

### 📱 Run on device

```bash
npm run android
npm run ios
npm run web
```

---

## 🎨 Design Philosophy

- 📱 Mobile-first UI with clean hierarchy
- 🎬 Animation-driven feedback & progression
- 🎮 Game-inspired interaction patterns
- 🎨 Consistent theming across all screens

---

## 📱 Branding

- 🎮 **App Name:** GameNest
- ✨ **Tagline:** _Pick your game. Start your run._
- 🎯 Unified design across landing, gameplay & results

---
## 📱 Live Demo

Experience GameNest on your device:

🔗 Download APK:  
https://expo.dev/accounts/akshayasomu14/projects/matiks-ui/builds/009f3b82-68be-4544-acc4-082a06ffcbb8

---

## 💡 Highlights

- 🚀 Built with performance-focused animations (Reanimated)
- 🧠 Strong UX flow with staged reveal system
- 🎯 Designed like a real product, not just a demo

---

## 📄 License

📌 Built for **learning, experimentation, and portfolio demonstration**.

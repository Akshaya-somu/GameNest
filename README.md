# 🚀 Matiks UI – Animated Result Screen

A polished, production-quality **post-game result experience** built using **React Native (Expo)** and **Reanimated 3**.

This project replicates and enhances a modern **game-style achievement flow**, focusing on smooth animations, UI clarity, and user engagement.

---

## ✨ Features

### 🎯 Score Reveal System

- Animated score counter (0 → final value)
- Overshoot + smooth easing for natural feel
- Circular progress ring with glow effect

### 🔥 Combo Streak Badge

- Entry animation: scale (0 → 1.15 → 1)
- Continuous flame pulse (scale + opacity)
- Reward-style visual feedback

### 🏆 Rank Reveal

- Slides up with fade-in
- Staggered animation after score completion
- Clean hierarchy for readability

### 🟧 Insight Cards (Swipeable)

- Horizontal swipe carousel
- Dynamic scaling (center focus effect)
- Includes performance + streak insights

### 🎮 Game Recommendations

- Interactive gradient cards
- Unique visual identity per game
- Includes preview visuals (grid / puzzle style)

### ✨ Share CTA

- Glow effect with subtle shimmer
- Press feedback (scale down → bounce)
- Designed for engagement

### 🎉 Confetti Celebration

- Triggered after score animation completes
- Lightweight particle burst (non-intrusive)

---

## ⚙️ Tech Stack

- **Expo SDK 54**
- **React Native 0.81**
- **React 19**
- **React Native Reanimated 3**
- **Expo Linear Gradient**
- **React Native SVG**
- **Expo Router**

---

## 🧠 Architecture

```
app/            → Routing (Expo Router)
screens/        → Screen composition (Result UI)
components/     → Reusable UI + animations
theme/          → Colors and design tokens
```

---

## 🎬 Animation Timeline

The UI follows a staged animation flow:

1. Score begins counting (with glow + ring)
2. Combo badge pops into view
3. Rank slides in with delay
4. Insight cards appear
5. Share button activates (glow + interaction)
6. Confetti burst celebrates completion

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run start
```

### 3. Run on device

```bash
npm run android
npm run ios
npm run web
```

---

## 📌 Key Highlights

- Fully UI-thread animations (Reanimated 3)
- No unnecessary re-renders (optimized performance)
- Clean, modular component structure
- Mobile-first, production-ready design
- Inspired by real-world game UX patterns

---

## 🔗 Repository

👉 https://github.com/Akshaya-somu/matiks-ui

---

## 📄 License

This project is built for **learning, experimentation, and portfolio demonstration**.

# 🌍 WanderPlan AI

> AI-powered travel itinerary generator — plan your perfect trip in seconds

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://YOUR_VERCEL_URL_HERE)
[![React](https://img.shields.io/badge/React-18-blue)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-orange)](https://firebase.google.com)

## 📌 What It Does

WanderPlan AI generates complete, personalized travel itineraries using Groq AI (Llama 3.3).
Enter a destination, trip duration, budget, and travel group — get a full hotel list,
real attractions, real restaurants, and a day-by-day plan instantly.

## ✨ Features

- 🤖 **AI Trip Generation** — Groq Llama 3.3 generates custom hotel + itinerary plans
- 🏨 **Real Hotel Data** — Foursquare API returns actual hotels with ratings and addresses
- 📍 **Real Attractions & Restaurants** — Foursquare data for the exact destination
- 🔍 **Smart Destination Search** — OpenStreetMap Nominatim autocomplete (free, no billing)
- 🔐 **Google OAuth** — One-click sign in with Google
- 💾 **Trip History** — All trips saved to Firebase Firestore
- 🌙 **Dark Mode** — System-aware theme with manual toggle
- 🔗 **Trip Sharing** — Copy shareable trip link with one click
- 🗑️ **Delete Trips** — Remove trips from your history
- 📱 **Responsive** — Works on desktop and mobile

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, TailwindCSS, shadcn/ui, Framer Motion |
| AI | Groq API (Llama 3.3 70B) |
| Database | Firebase Firestore |
| Auth | Google OAuth 2.0 |
| Places | Foursquare Places API |
| Photos | Wikimedia, Pexels, Unsplash |
| Maps | OpenStreetMap Nominatim |
| Deployment | Vercel |

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env
```
Fill in your API keys in `.env` — all services have free tiers, no billing required.

### 4. Run locally
```bash
npm run dev
```

## 🔑 Required API Keys (All Free)

| Service | Get Key At | Cost |
|---|---|---|
| Google OAuth | console.cloud.google.com | Free |
| Groq AI | console.groq.com | Free |
| Firebase | console.firebase.google.com | Free |
| Foursquare | foursquare.com/developer | Free |
| Pexels | pexels.com/api | Free |

## 📄 License

MIT — feel free to use this as a learning reference.

---

Built by **Your Name** · [GitHub](https://github.com/YOUR_USERNAME) · [LinkedIn](https://linkedin.com/in/YOUR_LINKEDIN)
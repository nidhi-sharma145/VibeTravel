<<<<<<< HEAD
# ✈️ VibeTravel — AI-Powered Travel Planner

> A production-grade luxury travel planning SaaS web application built with the **MERN Stack** (MongoDB, Express, React, Node.js), **Google Gemini AI**, **React Leaflet (OpenStreetMap)**, and **Tailwind CSS**.

![VibeTravel Banner](https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80)

---

## ✨ Features Breakdown

### 🎨 Premium Glassmorphism & Aurora UI/UX
- **Modern Dark Aesthetic**: Inspired by Apple, Linear, Stripe, and Airbnb.
- **Micro-Interactions & Animations**: Powered by Framer Motion, with glowing buttons, floating background blobs, and card hover tilt.
- **Responsive Design**: Flawless experience across mobile, tablet, and desktop screens.

### 🤖 Google Gemini AI Trip Architect
- **Day-by-Day Detailed Schedules**: Morning, Afternoon, Evening, and Night activity slots with venue recommendations and price estimates.
- **Hotels & Dining Recommendations**: Curated hotel listings with star ratings, highlights, price per night, and booking links.
- **Dynamic Fallback AI Engine**: Out-of-the-box offline itinerary generation if no Gemini API key is configured.

### 🚘 Smart Transport Recommender *(Key Feature)*
- Multi-modal comparison between **Flight**, **Train**, **Bus**, and **Car**.
- Computes estimated cost, total duration, pros/cons, and car fuel/tolls.
- Highlights an **"AI Recommended Choice"** based on user budget, travel style, and travel speed preferences.

### 🗺️ Interactive OpenStreetMap (Leaflet)
- Interactive Leaflet map rendering customized map pins for:
  - 💜 Accommodations & Boutique Resorts
  - 🩵 Itinerary Activity Spots

### 📊 Integrated Travel Management Tools
- **Expense Tracker Modal**: Real-time spending logger with category breakdown and progress bar against initial budget.
- **Packing Checklist**: Interactive checklist with completion progress tracking.
- **Weather & Safety Widget**: Forecast summary, rain probability, safety advisory, and emergency contacts.
- **Travel Journal**: Save personal notes and memories per trip.
- **PDF Export**: Print-ready and downloadable PDF itinerary output.

### 🛡️ Admin Dashboard & Security
- **Role-Based Access Control**: JWT Authentication with Bcrypt password hashing.
- **Executive Admin Panel**: Metrics overview, User Management (Role toggles & deletion), and System Trip Management.

---

## 🛠️ Tech Stack

### Frontend
- **React 18** & **Vite**
- **Tailwind CSS v3** (Custom glassmorphism & Aurora glow)
- **Framer Motion** (Page transitions & micro-interactions)
- **React Router v6** (Protected & Admin routing)
- **React Query** (`@tanstack/react-query`)
- **Axios** (With Bearer token interceptor)
- **React Leaflet** & **OpenStreetMap**
- **Lucide Icons** & **React Icons**

### Backend
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose**
- **JWT** (JSON Web Tokens) & **Bcryptjs**
- **Helmet** & **Express Rate Limit**
- **Google Generative AI SDK** (`@google/generative-ai`)

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (Optional — built-in in-memory fallback available)

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/VibeTravel.git
cd VibeTravel
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file inside `/server`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibetravel
JWT_SECRET=your_super_secret_jwt_key_vibetravel_2026
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the backend server:
```bash
npm start
```

### 3. Frontend Setup
In a new terminal window:
```bash
cd client
npm install
npm run dev
```

Open your browser and visit: **`http://localhost:3000`**

---

## 🔑 Demo Login Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Traveler User** | `alex@vibetravel.com` | `password123` |
| **System Admin** | `admin@vibetravel.com` | `admin123` |

---

## 📁 Repository Directory Structure

```
VibeTravel/
├── client/                              # React + Vite + Tailwind Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/                  # Navbar, Footer, BlobBackground, GlassCard
│   │   │   └── trip/                    # SmartTransportComparison, InteractiveMapView, ExpenseTrackerModal
│   │   ├── context/                     # AuthContext, ThemeContext
│   │   ├── pages/                       # LandingPage, LoginPage, RegisterPage, DashboardPage, CreateTripPage, TripDetailsPage, ProfilePage, AdminDashboardPage, WishlistPage
│   │   └── services/                    # api.js
│   ├── tailwind.config.js
│   └── vite.config.js
└── server/                              # Express Node.js REST API Backend
    ├── config/                          # db.js
    ├── controllers/                     # authController, tripController, aiController, adminController
    ├── middleware/                      # authMiddleware, errorMiddleware
    ├── models/                          # User, Trip, Expense
    ├── routes/                          # authRoutes, tripRoutes, aiRoutes, adminRoutes
    └── server.js
```

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
=======
# VibeTravel
>>>>>>> fb5d23689b0b400559410528b58246b97d1c90f7

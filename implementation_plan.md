# Implementation Plan - MoveEasy India MVP

This implementation plan details the strategy, architecture, and step-by-step process to build the MoveEasy India Minimum Viable Product (MVP).

## Goal Description
The goal is to build an interactive, high-fidelity relocation platform ("MoveEasy India") designed for students, interns, and young professionals. Instead of a standard rental listing site, this platform solves the entire relocation journey by recommending safe and transit-friendly areas, calculating commute times, showing verified properties (PGs, hostels, shared flats), and matching users with compatible flatmates based on company, college, language, and lifestyle preferences.

---

## User Review Required

> [!IMPORTANT]
> - **Monorepo Design:** We propose setting up a clean monorepo in the workspace root, containing a Next.js (Page Router or App Router) React frontend and a Node.js + Express + TypeScript backend.
> - **Design System:** We will employ a premium, sleek dark-themed UI (`hsl(220, 25%, 10%)`) with glassmorphic cards (`hsla(220, 20%, 15%, 0.7)`), glowing neon borders (Deep Violet/Teal accents), and Outfit/Inter typography, completely custom-coded using Vanilla CSS.

---

## Open Questions

> [!IMPORTANT]
> 1. **Next.js Routing Setup:** Do you prefer using Next.js **Page Router** or **App Router** for this MVP?
> 2. **Map Visualization:** Should we integrate a Leaflet map (using open-source OpenStreetMap, which requires no API keys/billing setup) or Google Maps API (which requires an active Google Cloud API key)?
> 3. **AI Relocation Assistant:** For the AI onboarding assistant, should we connect it to a real OpenAI API (requires an API key) or build a high-fidelity local rules-based AI guide that mimics the assistant without incurring costs during initial testing?
> 4. **Authentication:** Should we implement auth mock-ups for local testing first, or integrate Clerk/Firebase Auth directly? (We recommend starting with a high-fidelity session mockup that allows switching between test personas like "NIT Patna graduate joining Wipro" or "IIT intern" to easily demonstrate features, then hook up Clerk/Firebase).

---

## Proposed Changes

### Monorepo Infrastructure

#### [NEW] [package.json](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/package.json)
- Define workspace-wide run scripts to bootstrap and launch both frontend and backend concurrently.

---

### Backend Service (`backend/`)

#### [NEW] [package.json](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/backend/package.json)
- Define Node.js Express service dependencies (TypeScript, Express, CORS, dotenv, etc.).

#### [NEW] [tsconfig.json](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/backend/tsconfig.json)
- TypeScript configuration for compiler options.

#### [NEW] [src/db.ts](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/backend/src/db.ts)
- Local Mock database engine pre-seeded with:
  - Bangalore neighborhood metrics (HSR Layout, BTM Layout, Koramangala, Bommanahalli, Electronic City) with safety, metro, cost, and food scores.
  - Realistic user/flatmate profiles (e.g. graduates from NIT Patna, IIT, etc. joining Wipro, Infosys).
  - Verified accommodations (PGs, shared flats, flexible 1-3 month listings).

#### [NEW] [src/server.ts](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/backend/src/server.ts)
- Initialize Express server and routing.
- Set up endpoints:
  - `POST /api/recommendations` - Computes optimal areas and commute times from office/college landmark.
  - `POST /api/flatmates/match` - Filters and matches roommate profiles based on filters.
  - `POST /api/connections` - Handles mock connection requests.
  - `POST /api/chat` - Feeds and responds via relocation chatbot assistant.

---

### Frontend Web App (`frontend/`)

#### [NEW] [package.json](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/frontend/package.json)
- Next.js React frontend dependencies.

#### [NEW] [src/styles/globals.css](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/frontend/src/styles/globals.css)
- Custom CSS design system: HSL color tokens, dark background, glassmorphism card designs, glowing states, smooth micro-animations, and responsive grids.

#### [NEW] [src/pages/index.tsx](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/frontend/src/pages/index.tsx)
- Landing Page with high-impact hero heading, glassmorphic conversational search bar ("I got a job/internship at: ..."), and pre-seeded quick search options.

#### [NEW] [src/pages/dashboard.tsx](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/frontend/src/pages/dashboard.tsx)
- The core area recommendation board showing safety, metro, food, and cost rings, commute details, and verified short-term accommodation suggestions.

#### [NEW] [src/pages/flatmates.tsx](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/frontend/src/pages/flatmates.tsx)
- The Roommate Match grid. Users filter by college (e.g. NIT Patna), company (e.g. Wipro), native language, and view mutual match percentages. Contains a connection drawer.

#### [NEW] [src/pages/chat.tsx](file:///c:/Users/debaj/OneDrive/Desktop/MoveEasy%20India/frontend/src/pages/chat.tsx)
- Conversational chat screen with matched roommates and the AI Relocation Assistant.

---

## Verification Plan

### Automated Tests
- Run validation scripts for checking:
  - The roommate matching score algorithm correctness (weighting college, company, language, and habits).
  - Commute duration estimations based on coordinate distance.

### Manual Verification
1. Boot application using workspace scripts.
2. Navigate to landing page, type `"Electronic City, Bangalore"` in search bar, and verify recommendation dashboard loads with top-performing neighborhoods.
3. Check safety, cost, metro, and food metrics, and ensure commute calculations render correctly.
4. Go to flatmates page, select `"NIT Patna"` or `"Wipro"` and verify matching compatibility profiles are listed.
5. Interact with the chat assistant, query travel tips (e.g. "commute from airport to HSR") and check AI chatbot replies.


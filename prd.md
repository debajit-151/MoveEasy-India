# Product Requirements Document (PRD)
## MoveEasy India - The Relocation Operating System

---

## 1. Executive Summary & Vision
**MoveEasy India** is a specialized relocation operating system designed for students, freshers, interns, and young professionals transitioning to major Indian tier-1 cities (starting with Bangalore). 

Unlike traditional listing platforms (e.g., NoBroker, MagicBricks) that focus strictly on property transactions, MoveEasy India solves the entire end-to-end relocation journey: **"I got a job/college admission in a new city—now what?"**

The platform integrates:
1. **Context-Aware Recommendations:** Matching office/college locations to transit-friendly, safe, and cost-effective neighborhoods.
2. **Short-Term & Flexible Housing:** Tailored listings for summer internships (1-3 months) and temporary first-week stays.
3. **Verified Flatmate Matching:** Connecting users based on company, college, language, and budget.
4. **Hyperlocal Intelligence (Relocation Score):** Rating neighborhoods on safety, metro access, cost of living, and food availability.
5. **AI Onboarding Assistant:** Conversational guidance to handle the stress of moving.

---

## 2. Target Audience & Personas
### Primary Personas
1. **The Placed Campus Graduate (e.g., Amit from NIT Patna)**
   - *Scenario:* Placed at a tech firm in Electronic City, Bangalore.
   - *Needs:* Affordable housing (₹10k-18k), easy commute, verified roommates from his college/company, and assistance with local languages/culture.
2. **The Summer Intern (e.g., Priya from IIT Kharagpur)**
   - *Scenario:* 2-month summer internship in HSR Layout, Bangalore.
   - *Needs:* Short-term shared room or co-living, zero-brokerage, safe environment, and proximity to office.
3. **The Experienced Job Switcher**
   - *Scenario:* Moving from Pune to Bangalore for a new job in Outer Ring Road (ORR).
   - *Needs:* High-safety premium area, 1BHK or independent studio, quick commute, and seamless transition services.

---

## 3. Core Features & Functional Requirements

### 3.1 User Onboarding & Profile Creation
- **Job/College Details Upload:** Users enter details or upload an offer letter:
  - Company/College Name
  - Office/Campus Location
  - Expected Joining Date
  - Monthly Budget Range
  - Language(s) Spoken
  - Preferred Food Habits (Veg / Non-Veg / Vegan)
- **Housing Preferences:** Selects accommodation types (PG, Hostel, Flat-share, Private Flat) and duration (1 month, 3 months, 1 year+).

### 3.2 AI-Powered Area Recommendation Engine
- **Input:** Office location (latitude/longitude or landmark).
- **Output:** Top 3 recommended neighborhoods ranked by proximity, rent, and student/fresher density.
- **Relocation Score (Out of 10):**
  - **Safety:** Walkability, lighting, feedback from female residents.
  - **Metro Access:** Nearest station distance and connectivity.
  - **Cost:** Average rent, daily expenses.
  - **Food:** Messes, PG food availability, density of restaurants/swiggy zones.
- **Commute Calculator:** Travel time via Metro, Cab, and two-wheelers during peak hours.

### 3.3 Accommodation Listing & Verification System
- **Categories:**
  - *Short-Term Stay:* PGs, hostels, and first-week temp rooms (no deposit lock-ins).
  - *Shared Flats:* Pre-rented flats looking for a flatmate.
  - *Independent Rentals:* 1RK/1BHK/2BHK flats.
- **Anti-Fraud Mechanics:**
  - Listings marked as **"MoveEasy Verified"** are physically audited or verified via video calls.
  - Strict reporting mechanism for spam/brokers hiding as owners.

### 3.4 Verified Flatmate Matching
- **Match Factor Algorithm:** Calculates compatibility scores based on:
    - Same Company/Industry
    - Same College/Alumni Network
    - Shared Languages
    - Lifestyle Preferences (Smoking/Drinking, Pets, Night Owl vs. Early Bird)
- **Chat Interface:** Secure in-app messaging to discuss living arrangements without sharing phone numbers initially.

### 3.5 AI Relocation Assistant
- **24/7 Chatbot:** Conversational helper answering queries like:
  - *"How do I travel from Bangalore Airport to HSR Layout cheaply?"*
  - *"Where is the nearest regional market for cheap furniture?"*
  - *"Help me write a rental agreement draft."*

---

## 4. Technical Architecture (MVP Stack)
- **Frontend:** Next.js (React) styled with Vanilla CSS for custom, high-fidelity responsive design.
- **Backend:** Node.js + Express (TypeScript) for robust API handling.
- **Database:** PostgreSQL (with PostGIS extension for geographical calculations like commute circles).
- **Authentication:** Clerk or Firebase Auth for secure social login and role management.
- **Geocoding & Maps:** OpenStreetMap / Leaflet (cost-effective) or Google Maps API (place suggestions, route duration).
- **AI Engine:** OpenAI API (GPT-4o-mini) for local onboarding guides and profile parser.

---

## 5. Monetization Strategy (MVP and Scale)
1. **Freemium User Tier:**
   - **Free:** Explore areas, view public listings, send up to 3 flatmate requests.
   - **Premium Match Pass (₹299):** Unlimited flatmate contacts, direct landlord/PG contact access, AI-generated custom rental agreement draft.
2. **Hostel/PG Partnership Commission:**
   - Charge PG/Hostel operators a standard referral fee for every booking processed through the platform.
   - Featured placements for verified PG accommodations.

---

## 6. Phase-Wise Release Schedule
- **Phase 1 (Bangalore Focus):** Support Tech corridors (HSR Layout, Koramangala, Indiranagar, Electronic City, Bellandur/ORR).
- **Phase 2 (Hyderabad & Pune Expansion):** Target Gachibowli, Madhapur, Hinjewadi, and Viman Nagar.
- **Phase 3 (Pan-India Tier-1/2):** Scale to Delhi NCR, Chennai, Pune, and major educational/IT hubs.

# UI Wireframe Specification & Mockups
## MoveEasy India - Visual Experience Architecture

This document describes the user interface flow, key layouts, design system guidelines, and high-fidelity mockups for **MoveEasy India**.

---

## 1. Design System Tokens (Aesthetic Direction)
To stand out and offer a premium "startup" experience, the design utilizes a **sleek dark mode** themed with glowing neon borders, clean sans-serif typography, and glassmorphic card overlays.

| Token | Value | Use Case |
| :--- | :--- | :--- |
| **Primary Color** | `hsl(260, 85%, 60%)` (Deep Violet) | Brand Identity, primary buttons |
| **Secondary Accent**| `hsl(170, 90%, 45%)` (Neon Teal) | Verification badges, Relocation scores, highlights |
| **Background Color**| `hsl(220, 25%, 10%)` (Slate Dark) | Main app backgrounds |
| **Card Surface** | `hsla(220, 20%, 15%, 0.7)` | Glassmorphism card surfaces with blur |
| **Typography** | `Outfit`, `Inter` (Google Fonts) | Headings and readability-focused text |

---

## 2. Key Screen Wireframe Layouts

### 2.1 Screen 1: The Landing Page (Conversational Search)
- **Top Bar:** MoveEasy India Logo (left), "Find Flatmates", "PGs & Hostels", "Premium Match Pass" navigation items, and User Profile/Auth button (right).
- **Hero Section:**
  - Giant heading: `"Relocate to your new city, stress-free."`
  - Subtext: `"Enter your office or college location, and let our AI curate the best neighborhoods, roommates, and verified rooms."`
  - **Conversational Search Bar:** A large input field with an action button:
    `[ I got a job/internship at: "Electronic City, Bangalore" | Go ➔ ]`
- **Featured Cities Section:** Minimalist circular icons for Bangalore, Hyderabad, Pune with user count tags (e.g., "4,200+ users relocating here this month").

### 2.2 Screen 2: Neighborhood & Relocation Score Dashboard
- **Two-Column Split Layout (Desktop):**
  - **Left Sidebar (Filter & Input):** Allows tweaking budget range (e.g., ₹10k–18k), travel mode (metro, two-wheeler), and roommate requirements.
  - **Right Content Panel:** Displays 3 Recommended Neighborhood columns or cards:
    - **Card Header:** Neighborhood name (e.g., "HSR Layout"), Distance to destination (e.g., "5.4 km"), Commute duration (e.g., "15–20 mins").
    - **Relocation Score Radar/Ring:** A glowing circular score (e.g., `8.2/10`) breaking down:
      - Safety: `8.5/10` (Verified streets, good lighting)
      - Metro: `7/10` (HSR Metro station 1.2km)
      - Cost: `6/10` (Mid-to-high rent range)
      - Food: `9/10` (Active Swiggy/Zomato, 15+ mess outlets)
    - **Flatmates Count indicator:** "23 Roommates joining Infosys/Wipro live nearby."
    - **Verified Listings snippet:** Horizontal scroll showing PGs and shared flats starting from ₹11,000/month.

### 2.3 Screen 3: Roommate Matching Grid
- **Filter Bar:** Simple pills for: `[ Company: Wipro ]` `[ College: NIT Patna ]` `[ Lang: Hindi ]` `[ Budget: Under ₹15k ]`.
- **Match Grid:**
  - Glassmorphic user cards displaying:
    - User avatar, name, age, and destination.
    - Match score percentage (e.g., "94% Match").
    - Profile tags: `NIT Patna Graduate`, `Joining Wipro`, `Speaks Hindi/English`, `Veg-only`.
    - CTA: `[ Request Connection ]` (Triggers notifications without exposing contact numbers).

---

## 3. High-Fidelity UI Mockups

### Landing Page View
The visual preview shows the dark mode glassmorphism interface, showcasing search queries and neighborhood score cards.

![Landing Page Mockup](C:\Users\debaj\.gemini\antigravity\brain\76ff3d25-ec2a-4142-aea6-ea6ce81ef0df\landing_page_mockup_1780725180136.png)

---

### Roommate Match Screen
The visual preview shows how users can filter roommates by company, college, and language, and view compatibility cards.

![Flatmate Match Mockup](C:\Users\debaj\.gemini\antigravity\brain\76ff3d25-ec2a-4142-aea6-ea6ce81ef0df\flatmate_match_mockup_1780725196834.png)

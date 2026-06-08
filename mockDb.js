/**
 * MoveEasy India - Mock Database Seed File
 * Pre-seeded Bangalore data: Neighborhoods, Flatmates, and Properties
 */

const mockDb = {
  // Neighborhood details with relocation scores and commute mapping
  neighborhoods: [
    {
      id: "hsr-layout",
      name: "HSR Layout",
      description: "HSR Layout is the startup hub of Bangalore, boasting excellent food joints, tree-lined avenues, and close proximity to Outer Ring Road (ORR) tech parks.",
      lat: 12.9141,
      lng: 77.6413,
      scores: {
        safety: 8.5,
        metro: 6.8,
        cost: 6.5, // 6.5 means higher cost, i.e., moderate-to-high rent
        food: 9.2,
        overall: 7.8
      },
      commutes: {
        "Electronic City": { time: 25, distance: 12.5, mode: "Cab / Two-Wheeler" },
        "HSR Layout": { time: 5, distance: 1.0, mode: "Walkable" },
        "Outer Ring Road / Bellandur": { time: 15, distance: 5.2, mode: "Metro / Auto" },
        "Indiranagar": { time: 30, distance: 9.8, mode: "Cab / Metro" }
      },
      rentRange: "₹12,000 - ₹20,000"
    },
    {
      id: "btm-layout",
      name: "BTM Layout",
      description: "BTM Layout is highly popular among students and freshers due to its budget-friendly PG options, extensive food stalls, and close connectivity to Koramangala.",
      lat: 12.9166,
      lng: 77.6101,
      scores: {
        safety: 7.8,
        metro: 8.0, // Good connectivity, near RV Road / Jayanagar metro
        cost: 8.5, // Higher cost score means very budget-friendly rent
        food: 8.8,
        overall: 8.3
      },
      commutes: {
        "Electronic City": { time: 30, distance: 15.0, mode: "Bus / Two-Wheeler" },
        "HSR Layout": { time: 10, distance: 3.5, mode: "Auto / Two-Wheeler" },
        "Outer Ring Road / Bellandur": { time: 22, distance: 8.5, mode: "Bus" },
        "Indiranagar": { time: 35, distance: 11.2, mode: "Metro" }
      },
      rentRange: "₹8,000 - ₹14,000"
    },
    {
      id: "bommanahalli",
      name: "Bommanahalli",
      description: "Bommanahalli sits on the Hosur Road highway. It offers incredibly affordable housing and direct transit routes to Electronic City, making it a favorite for fresh graduates.",
      lat: 12.9030,
      lng: 77.6244,
      scores: {
        safety: 7.2,
        metro: 7.5,
        cost: 9.0, // Incredibly budget-friendly rent
        food: 7.8,
        overall: 7.9
      },
      commutes: {
        "Electronic City": { time: 18, distance: 9.2, mode: "Two-Wheeler / Express bus" },
        "HSR Layout": { time: 12, distance: 4.1, mode: "Auto" },
        "Outer Ring Road / Bellandur": { time: 28, distance: 9.8, mode: "Bus" },
        "Indiranagar": { time: 40, distance: 13.5, mode: "Cab" }
      },
      rentRange: "₹7,000 - ₹12,000"
    },
    {
      id: "koramangala",
      name: "Koramangala",
      description: "Koramangala is the food and nightlife capital of Bangalore. It is highly vibrant, filled with cafes, but rent commands a premium price tag.",
      lat: 12.9279,
      lng: 77.6271,
      scores: {
        safety: 8.8,
        metro: 7.0,
        cost: 5.0, // High rent (low cost score)
        food: 9.6,
        overall: 7.6
      },
      commutes: {
        "Electronic City": { time: 35, distance: 16.0, mode: "Cab" },
        "HSR Layout": { time: 15, distance: 4.8, mode: "Auto / Two-Wheeler" },
        "Outer Ring Road / Bellandur": { time: 25, distance: 7.5, mode: "Auto" },
        "Indiranagar": { time: 20, distance: 6.2, mode: "Two-Wheeler" }
      },
      rentRange: "₹15,000 - ₹25,000"
    },
    {
      id: "electronic-city",
      name: "Electronic City Phase 1",
      description: "Electronic City is the IT heartland of south Bangalore. Perfect for people working at Wipro, Infosys, Tech Mahindra, or HP, offering massive integrated co-living spaces.",
      lat: 12.8485,
      lng: 77.6601,
      scores: {
        safety: 8.2,
        metro: 6.0, // Metro line construction near completion
        cost: 8.0, // Cost is very decent for IT workers
        food: 8.0,
        overall: 7.6
      },
      commutes: {
        "Electronic City": { time: 5, distance: 1.2, mode: "Walkable" },
        "HSR Layout": { time: 25, distance: 12.0, mode: "Elevated Tollway Cab" },
        "Outer Ring Road / Bellandur": { time: 40, distance: 18.2, mode: "Cab" },
        "Indiranagar": { time: 50, distance: 22.0, mode: "Cab" }
      },
      rentRange: "₹9,000 - ₹16,000"
    }
  ],

  // Mock flatmate profiles seeking roommates
  flatmates: [
    {
      id: "user-1",
      name: "Amit Kumar",
      age: 22,
      gender: "male",
      college: "NIT Patna",
      company: "Wipro",
      role: "Software Engineer Intern",
      language: "Hindi, English",
      budget: 12000,
      food: "veg",
      habits: { smoking: "no", drinking: "socially" },
      bio: "Recently placed at Wipro, Bangalore! Looking for a chill flatmate to share a 2BHK. I love coding, gaming, and tea runs.",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
      joiningDate: "July 2026",
      verified: true
    },
    {
      id: "user-2",
      name: "Rahul Sinha",
      age: 23,
      gender: "male",
      college: "NIT Patna",
      company: "Infosys",
      role: "System Engineer",
      language: "Hindi, Bhojpuri, English",
      budget: 10000,
      food: "any",
      habits: { smoking: "no", drinking: "no" },
      bio: "Moving to Bangalore from Patna. Very clean person, looking to share a budget PG or flat in BTM Layout or Bommanahalli.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      joiningDate: "July 2026",
      verified: true
    },
    {
      id: "user-3",
      name: "Priya Sharma",
      age: 21,
      gender: "female",
      college: "IIT Kharagpur",
      company: "Google",
      role: "UX Design Intern",
      language: "Hindi, English, Bengali",
      budget: 18000,
      food: "veg",
      habits: { smoking: "no", drinking: "no" },
      bio: "2-month summer internship at Google ORR office. Need a safe co-living space or flat share in HSR Layout. Must be clean and female-only.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      joiningDate: "June 2026",
      verified: true
    },
    {
      id: "user-4",
      name: "Ananya Deshmukh",
      age: 25,
      gender: "female",
      college: "COEP Pune",
      company: "Wipro",
      role: "Senior Consultant",
      language: "Marathi, Hindi, English",
      budget: 20000,
      food: "any",
      habits: { smoking: "outside", drinking: "socially" },
      bio: "Switching jobs and relocating from Pune. Prefers a quiet apartment in Koramangala or HSR Layout. I cook Marathi meals and practice yoga.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
      joiningDate: "July 2026",
      verified: false
    },
    {
      id: "user-5",
      name: "Karthik Raja",
      age: 22,
      gender: "male",
      college: "VIT Vellore",
      company: "TCS",
      role: "Graduate Engineer Trainee",
      language: "Tamil, English",
      budget: 11000,
      food: "any",
      habits: { smoking: "no", drinking: "no" },
      bio: "Relocating to Bangalore. Looking for roommates to rent a 3BHK in HSR Layout. Love watching football (Chelsea fan).",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
      joiningDate: "July 2026",
      verified: true
    },
    {
      id: "user-6",
      name: "Sneha Nair",
      age: 22,
      gender: "female",
      college: "NIT Calicut",
      company: "Infosys",
      role: "Associate Developer",
      language: "Malayalam, English, Hindi",
      budget: 13000,
      food: "any",
      habits: { smoking: "no", drinking: "socially" },
      bio: "Joining Infosys in Electronic City. Looking for a female roommate for a PG or shared room. Big movie buff!",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
      joiningDate: "July 2026",
      verified: true
    }
  ],

  // Properties / Accommodation listings
  properties: [
    {
      id: "prop-1",
      neighborhoodId: "hsr-layout",
      title: "Stanza Living Munich House (Co-living PG)",
      type: "pg",
      rent: 14500,
      sharing: "double",
      genderAllowed: "co-ed",
      amenities: ["Wi-Fi", "AC", "Power Backup", "Gym", "Meals Included"],
      isVerified: true,
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=300",
      contact: "+91 98765 43210",
      lat: 12.9102,
      lng: 77.6450
    },
    {
      id: "prop-2",
      neighborhoodId: "hsr-layout",
      title: "Premium 2BHK Shared Flat Room",
      type: "shared_flat",
      rent: 16000,
      sharing: "single",
      genderAllowed: "girls",
      amenities: ["Wi-Fi", "Washing Machine", "Kitchen access", "Security"],
      isVerified: true,
      image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=300",
      contact: "+91 99999 88888",
      lat: 12.9180,
      lng: 77.6390
    },
    {
      id: "prop-3",
      neighborhoodId: "btm-layout",
      title: "Zolo Stay Staycation (Luxury PG)",
      type: "pg",
      rent: 9500,
      sharing: "double",
      genderAllowed: "boys",
      amenities: ["Wi-Fi", "Power Backup", "Daily Cleaning", "Meals Included"],
      isVerified: true,
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=300",
      contact: "+91 90123 45678",
      lat: 12.9195,
      lng: 77.6080
    },
    {
      id: "prop-4",
      neighborhoodId: "bommanahalli",
      title: "Cozy 1RK Studio Apartment",
      type: "entire_flat",
      rent: 10500,
      sharing: "single",
      genderAllowed: "co-ed",
      amenities: ["Wi-Fi", "Kitchenette", "Refrigerator", "Balcony"],
      isVerified: false,
      image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&q=80&w=300",
      contact: "+91 91111 22222",
      lat: 12.9045,
      lng: 77.6260
    },
    {
      id: "prop-5",
      neighborhoodId: "electronic-city",
      title: "Colive 157 Nexus (Silicon Valley Room)",
      type: "pg",
      rent: 11000,
      sharing: "double",
      genderAllowed: "co-ed",
      amenities: ["Wi-Fi", "Smart TV", "Games Room", "Housekeeping", "Biometric Entry"],
      isVerified: true,
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=300",
      contact: "+91 92222 33333",
      lat: 12.8450,
      lng: 77.6620
    },
    {
      id: "prop-6",
      neighborhoodId: "koramangala",
      title: "Gated Society 3BHK Shared Room",
      type: "shared_flat",
      rent: 18500,
      sharing: "single",
      genderAllowed: "boys",
      amenities: ["Wi-Fi", "Gym", "Swimming Pool", "Parking", "Cook Available"],
      isVerified: true,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=300",
      contact: "+91 94444 55555",
      lat: 12.9300,
      lng: 77.6220
    }
  ],

  // AI responses depending on user search queries
  aiKnowledgeBase: {
    general: "Welcome to MoveEasy India! I am your local onboarding assistant. I can guide you on travel routes from Bangalore airport (KIA), local rent standards, food spots, PG rules, and direct packing list suggestions. Ask me anything!",
    airport: "To travel cheaply from Kempegowda International Airport (KIA) to South Bangalore (HSR/BTM/Electronic City), board the Vayu Vajra BMTC Volvo buses (KIA-7, KIA-8, or KIA-14). It costs around ₹250-300, whereas cabs (Ola, Uber, BluSmart) cost ₹1000-1400.",
    agreement: "For rental agreements in Bangalore, the standard term is 11 months, with a security deposit usually ranging from 5 to 10 months of rent (negotiable down to 2-3 months for PGs or shared flats). A stamp paper of ₹100 is typically used. In our premium dashboard, we can draft a digital rent agreement instantly!",
    furniture: "For cheap furniture and appliances, check out Rentomojo or Furlenco (for monthly renting). If you want to buy second-hand, visit the local markets in Shivaji Nagar, or browse local Facebook groups and Olx. BTM Layout also has multiple offline second-hand dealers.",
    safety: "Bangalore is generally one of India's safest cities for tech workers. Neighborhoods like HSR Layout and Koramangala are very active with streetlights, cafes, and active patrols. In Bommanahalli and other developing areas, it's advised to stick to primary corridors after 10 PM. Always check our safety scores compiled from verified female tenant reports!"
  }
};

// Export to window if running in browser
if (typeof window !== 'undefined') {
  window.mockDb = mockDb;
}

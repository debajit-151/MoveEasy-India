/**
 * MoveEasy India - Core Application Logic
 * Implements client-side state, matchmaking algorithm, UI rendering, and chat behaviors
 */

// Leaflet map instance and marker layer group
let map = null;
let markerGroup = null;

// Supabase Connection Configuration
// Fill in your credentials here to connect to a live Supabase database
const SUPABASE_URL = "https://dyryyfesjlvbzartfged.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR5cnV5ZmVzamx2YnphcnRmZ2VkIiwicm9sZSI6ImFub254LCJpYXQiOjE3ODA4MDE0MTksImV4cCI6MjA5NzgxOX0.V4-x_hCx8v11kyau0pRt0CGsqOfnccmdSDuZbGhyNng";
let supabaseClient = null;

if (SUPABASE_URL && SUPABASE_ANON_KEY && typeof supabase !== 'undefined') {
  supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  console.log("Supabase Client initialized successfully!");
} else {
  console.log("Using local mockDb adapter. Set SUPABASE_URL and SUPABASE_ANON_KEY in app.js to connect to a live database.");
}

// Promise timeout helper to prevent database queries from hanging indefinitely (e.g. during paused DBs or bad credentials)
function withTimeout(promise, timeoutMs = 1500) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("Database connection timeout")), timeoutMs))
  ]);
}

// Database query wrappers with graceful mockDb fallbacks
async function dbFetchNeighborhoods() {
  if (supabaseClient) {
    try {
      const { data, error } = await withTimeout(
        supabaseClient.from('neighborhoods').select('*'),
        1500
      );
      if (error) throw error;
      return data;
    } catch (err) {
      console.error("Error fetching neighborhoods from Supabase, falling back to mockDb:", err);
      return mockDb.neighborhoods;
    }
  }
  return mockDb.neighborhoods;
}

async function dbFetchProperties() {
  if (supabaseClient) {
    try {
      const { data, error } = await withTimeout(
        supabaseClient.from('properties').select('*'),
        1500
      );
      if (error) throw error;
      // Map database snake_case fields back to frontend camelCase
      return data.map(p => ({
        id: p.id,
        neighborhoodId: p.neighborhood_id,
        title: p.title,
        type: p.type,
        rent: p.rent,
        sharing: p.sharing,
        genderAllowed: p.gender_allowed,
        amenities: p.amenities,
        isVerified: p.is_verified,
        image: p.image_url,
        contact: p.contact_number,
        lat: p.lat,
        lng: p.lng
      }));
    } catch (err) {
      console.error("Error fetching properties from Supabase, falling back to mockDb:", err);
      return mockDb.properties;
    }
  }
  return mockDb.properties;
}

function initMap() {
  if (map) return; // already initialized
  const mapCanvas = document.getElementById("map-canvas");
  if (!mapCanvas) return;

  // Center on Bangalore initially
  map = L.map('map-canvas').setView([12.9141, 77.6413], 12);

  // Load standard OSM tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  markerGroup = L.layerGroup().addTo(map);
}

// Define Demo Personas to simulate authentic user profiles
const personas = {
  amit: {
    name: "Amit Kumar",
    college: "NIT Patna",
    company: "Wipro",
    language: "Hindi",
    gender: "male",
    budget: 12000,
    food: "veg",
    searchQuery: "Electronic City, Bangalore",
    preferredAreas: ["electronic-city", "bommanahalli", "btm-layout"]
  },
  priya: {
    name: "Priya Sharma",
    college: "IIT Kharagpur",
    company: "Google",
    language: "English",
    gender: "female",
    budget: 18000,
    food: "veg",
    searchQuery: "HSR Layout, Bangalore",
    preferredAreas: ["hsr-layout", "koramangala", "btm-layout"]
  },
  ananya: {
    name: "Ananya Deshmukh",
    college: "COEP Pune",
    company: "Wipro",
    language: "Marathi",
    gender: "female",
    budget: 20000,
    food: "any",
    searchQuery: "Outer Ring Road, Bangalore",
    preferredAreas: ["hsr-layout", "koramangala", "btm-layout"]
  }
};

// Global App State
let currentState = {
  activePersona: "amit",
  activeScreen: "landing-screen",
  currentDestination: "Electronic City",
  budgetFilter: 15000,
  commuteModeFilter: "any",
  durationFilter: "long",
  flatmateFilters: {
    company: "all",
    college: "all",
    language: "all",
    gender: "all"
  },
  activeChatId: "ai-assistant",
  connectionsList: ["ai-assistant"], // List of IDs in the inbox
  chatLogs: {
    "ai-assistant": [
      { sender: "ai", text: "Hey there! I am your AI Relocation Assistant. Congratulations on your new journey! Ask me anything about moving to Bangalore, travel tips from the airport, rental agreements, or finding local furniture.", time: "11:30 AM" }
    ]
  }
};

// Initialization on DOM Load
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initPersonaSwitcher();
  initSearch();
  initFilters();
  initFlatmates();
  initChat();

  // Initialize map canvas
  initMap();

  // Load default persona view
  switchPersona("amit");
});

// 1. Navigation Routing System
function initNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const logo = document.getElementById("nav-logo");

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetScreen = item.getAttribute("data-target");
      switchScreen(targetScreen);
    });
  });

  logo.addEventListener("click", () => {
    switchScreen("landing-screen");
  });
}

function switchScreen(screenId) {
  // Update screen visibility
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  }

  // Update navigation items styling
  document.querySelectorAll(".nav-item").forEach(item => {
    if (item.getAttribute("data-target") === screenId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  currentState.activeScreen = screenId;

  // Perform view-specific renders
  if (screenId === "dashboard-screen") {
    // Timeout gives DOM time to display screen before rendering map size calculations
    setTimeout(() => {
      initMap();
      if (map) {
        map.invalidateSize();
      }
      renderRecommendations();
    }, 100);
  } else if (screenId === "flatmates-screen") {
    renderFlatmates();
  } else if (screenId === "chat-screen") {
    renderChatList();
    renderChatMessages();
  }
}

// 2. Persona Quick-Switcher controller
function initPersonaSwitcher() {
  const buttons = document.querySelectorAll(".persona-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const selected = btn.getAttribute("data-persona");
      switchPersona(selected);
    });
  });
}

function switchPersona(personaKey) {
  currentState.activePersona = personaKey;
  const profile = personas[personaKey];

  // Update Landing input
  const searchInput = document.getElementById("search-location-input");
  if (searchInput) {
    searchInput.value = profile.searchQuery;
  }

  // Sync state budget with persona budget
  currentState.budgetFilter = profile.budget;
  const budgetSlider = document.getElementById("filter-budget");
  const budgetValText = document.getElementById("budget-value-display");
  if (budgetSlider && budgetValText) {
    budgetSlider.value = profile.budget;
    budgetValText.textContent = `Max: ₹${profile.budget.toLocaleString("en-IN")}`;
  }

  // Pre-seed search destination based on query
  if (profile.searchQuery.includes("Electronic City")) {
    currentState.currentDestination = "Electronic City";
  } else if (profile.searchQuery.includes("HSR Layout")) {
    currentState.currentDestination = "HSR Layout";
  } else if (profile.searchQuery.includes("Outer Ring Road")) {
    currentState.currentDestination = "Outer Ring Road / Bellandur";
  } else {
    currentState.currentDestination = "Electronic City";
  }

  // Update Active location badge
  const activeLocBadge = document.getElementById("active-location-badge");
  if (activeLocBadge) {
    activeLocBadge.textContent = currentState.currentDestination.split(" ")[0];
  }

  // Reset flatmate filters to showcase active profile matches
  resetFlatmateFilters();

  // If on Dashboard or Flatmate screens, re-render
  if (currentState.activeScreen === "dashboard-screen") {
    renderRecommendations();
  } else if (currentState.activeScreen === "flatmates-screen") {
    renderFlatmates();
  }
}

// 3. Landing Page Search Controller
function initSearch() {
  const btnGo = document.getElementById("btn-search-go");
  const inputEl = document.getElementById("search-location-input");
  const quickTags = document.querySelectorAll(".quick-tag");

  btnGo.addEventListener("click", () => {
    executeLocationSearch(inputEl.value);
  });

  inputEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      executeLocationSearch(inputEl.value);
    }
  });

  quickTags.forEach(tag => {
    tag.addEventListener("click", () => {
      const val = tag.getAttribute("data-value");
      inputEl.value = val;
      executeLocationSearch(val);
    });
  });
}

function executeLocationSearch(query) {
  if (!query.trim()) return;

  if (query.toLowerCase().includes("electronic")) {
    currentState.currentDestination = "Electronic City";
  } else if (query.toLowerCase().includes("hsr")) {
    currentState.currentDestination = "HSR Layout";
  } else if (query.toLowerCase().includes("outer") || query.toLowerCase().includes("orr") || query.toLowerCase().includes("bellandur")) {
    currentState.currentDestination = "Outer Ring Road / Bellandur";
  } else if (query.toLowerCase().includes("indiranagar")) {
    currentState.currentDestination = "Indiranagar";
  } else {
    // Default fallback
    currentState.currentDestination = "Electronic City";
  }

  // Sync display values
  const activeLocBadge = document.getElementById("active-location-badge");
  if (activeLocBadge) {
    activeLocBadge.textContent = currentState.currentDestination.split(" ")[0];
  }

  switchScreen("dashboard-screen");
}

// 4. Recommendation Dashboard calculations
function initFilters() {
  const budgetSlider = document.getElementById("filter-budget");
  const budgetText = document.getElementById("budget-value-display");
  const commuteMode = document.getElementById("filter-commute-mode");
  const durationSelect = document.getElementById("filter-duration");
  const applyBtn = document.getElementById("btn-apply-filters");

  budgetSlider.addEventListener("input", () => {
    budgetText.textContent = `Max: ₹${parseInt(budgetSlider.value).toLocaleString("en-IN")}`;
  });

  applyBtn.addEventListener("click", () => {
    currentState.budgetFilter = parseInt(budgetSlider.value);
    currentState.commuteModeFilter = commuteMode.value;
    currentState.durationFilter = durationSelect.value;
    renderRecommendations();
  });
}

async function renderRecommendations() {
  const container = document.getElementById("recs-card-container");
  if (!container) return;

  // Clear container
  container.innerHTML = "";

  const subTitle = document.getElementById("recommendation-subtitle");
  if (subTitle) {
    subTitle.innerHTML = `Showing areas optimized for commute to <strong>${currentState.currentDestination}</strong>`;
  }

  // Fetch from Supabase DB or fallback to mockDb
  const neighborhoods = await dbFetchNeighborhoods();
  const allProperties = await dbFetchProperties();

  // Get current persona for styling relevance
  const activeProfile = personas[currentState.activePersona];

  // Sort neighborhoods: prefer those linked to the current persona for top placements
  const sortedNeighborhoods = [...neighborhoods].sort((a, b) => {
    const isAPreferred = activeProfile.preferredAreas.includes(a.id);
    const isBPreferred = activeProfile.preferredAreas.includes(b.id);
    if (isAPreferred && !isBPreferred) return -1;
    if (!isAPreferred && isBPreferred) return 1;
    return b.scores.overall - a.scores.overall; // Fallback to score sorting
  });

  // Reset Leaflet Map Markers
  if (map && markerGroup) {
    markerGroup.clearLayers();
  }

  // Coordinates for panning the map
  let centerLat = 12.9141;
  let centerLng = 77.6413;

  sortedNeighborhoods.forEach((neighborhood, index) => {
    const commute = neighborhood.commutes[currentState.currentDestination] || { time: 30, distance: 10.0, mode: "Cab" };

    // Check budget matches
    const maxRentVal = parseInt(neighborhood.rentRange.split("-")[1].replace(/[^\d]/g, "")) * 1000;
    const meetsBudget = maxRentVal <= currentState.budgetFilter + 5000; // soft ceiling

    // Filter commute mode matches
    let modeLabelClass = "";
    if (currentState.commuteModeFilter === "metro" && neighborhood.scores.metro < 7.5) {
      modeLabelClass = "warning-text";
    }

    const card = document.createElement("div");
    card.className = "rec-card";

    // Highlight top badge
    if (index === 0) {
      const badge = document.createElement("span");
      badge.className = "rec-badge";
      badge.textContent = "🥇 Best Match";
      card.appendChild(badge);

      // Center map on the top recommended area
      centerLat = neighborhood.lat;
      centerLng = neighborhood.lng;
    } else if (index === 1) {
      const badge = document.createElement("span");
      badge.className = "rec-badge";
      badge.style.background = "linear-gradient(135deg, var(--accent-teal) 0%, hsl(170, 90%, 35%) 100%)";
      badge.style.color = "var(--bg-color)";
      badge.textContent = "🥈 Runner Up";
      card.appendChild(badge);
    }

    // Add marker for the neighborhood on the Leaflet Map
    if (map && markerGroup && neighborhood.lat && neighborhood.lng) {
      const areaMarker = L.circleMarker([neighborhood.lat, neighborhood.lng], {
        color: '#7b2cbf', // Purple glow outline
        fillColor: '#9d4edd',
        fillOpacity: 0.8,
        radius: 12
      }).addTo(markerGroup);

      areaMarker.bindPopup(`
        <div style="font-family: 'Outfit', sans-serif; color: #0f141c; min-width: 150px;">
          <h4 style="margin: 0 0 5px 0; font-size: 13px; font-weight: 700;">📍 ${neighborhood.name}</h4>
          <p style="margin: 0 0 8px 0; font-size: 11px;">Relocation Score: <strong>${neighborhood.scores.overall}/10</strong></p>
          <span style="font-size: 10px; background: #e0aaff; padding: 3px 8px; border-radius: 10px; color: #5a189a; font-weight: 600;">${commute.time} mins commute</span>
        </div>
      `);
    }

    // Commute styling tags
    const commuteText = `${commute.time} mins (${commute.distance} km)`;

    // Compute SVG stroke offset for score ring (radius = 45, circum = 2 * pi * r = ~283)
    const strokeCircumference = 283;
    const scoreVal = parseFloat(neighborhood.scores.overall.toFixed(1));
    const strokeDashoffset = strokeCircumference - (scoreVal / 10) * strokeCircumference;

    // Filter properties for this specific neighborhood
    const localProps = allProperties.filter(p => p.neighborhoodId === neighborhood.id);

    // Add markers for verified properties in this neighborhood on the Leaflet Map
    localProps.forEach(prop => {
      if (map && markerGroup && prop.lat && prop.lng) {
        // Red pin for properties
        const propMarker = L.marker([prop.lat, prop.lng]).addTo(markerGroup);
        propMarker.bindPopup(`
          <div style="font-family: 'Outfit', sans-serif; color: #0f141c; width: 180px;">
            <div style="background-image: url('${prop.image}'); height: 70px; background-size: cover; background-position: center; border-radius: 4px; margin-bottom: 6px;"></div>
            <h5 style="margin: 0 0 4px 0; font-size: 11px; font-weight: 700;">🏠 ${prop.title}</h5>
            <p style="margin: 0 0 4px 0; font-size: 10px; font-weight: 600; color: #10b981;">₹${prop.rent.toLocaleString("en-IN")}/mo</p>
            <p style="margin: 0 0 6px 0; font-size: 9px; color: #6b7280;">${prop.sharing} sharing • ${prop.genderAllowed}</p>
            <button class="btn-contact-popup" style="width:100%; border:none; background:#10b981; color:white; padding:4px 8px; border-radius:4px; font-size: 9px; font-weight: bold; cursor:pointer;" onclick="alert('🔑 Owner Contact: ${prop.contact}\\nApp: MoveEasy Verified')">View Owner Phone</button>
          </div>
        `);
      }
    });

    // Build Neighborhood score and accommodation layout
    let cardContent = `
      <div class="rec-info">
        <h3>${neighborhood.name}</h3>
        <p class="rec-desc">${neighborhood.description}</p>
        
        <div class="commute-info">
          <div class="commute-stat">
            <span>⏱️ Travel Time</span>
            <p class="highlight-teal">${commuteText}</p>
          </div>
          <div class="commute-stat">
            <span>🚇 Route Mode</span>
            <p>${commute.mode}</p>
          </div>
          <div class="commute-stat">
            <span>💵 Rent Range</span>
            <p>~ ${neighborhood.rentRange}</p>
          </div>
        </div>

        <div class="rec-actions">
          <button class="btn-accent btn-find-roommates-near" data-area="${neighborhood.name}">🤝 Match Flatmates</button>
          <button class="btn-secondary btn-chat-helper" data-topic="${neighborhood.name}">💬 Local Guide</button>
        </div>
      </div>

      <div class="score-section">
        <div class="score-circle-wrapper">
          <svg width="110" height="110">
            <circle class="score-circle-bg" cx="55" cy="55" r="45"></circle>
            <circle class="score-circle-progress" cx="55" cy="55" r="45" style="stroke-dashoffset: ${strokeDashoffset};"></circle>
          </svg>
          <div class="score-value">${scoreVal}<span>/10</span></div>
        </div>

        <div class="score-breakdown">
          <div class="breakdown-row">
            <span class="breakdown-label">🛡️ Safety</span>
            <span class="breakdown-value green">${neighborhood.scores.safety.toFixed(1)}</span>
          </div>
          <div class="breakdown-row">
            <span class="breakdown-label">🚇 Metro</span>
            <span class="breakdown-value ${neighborhood.scores.metro >= 7.5 ? 'green' : 'yellow'}">${neighborhood.scores.metro.toFixed(1)}</span>
          </div>
          <div class="breakdown-row">
            <span class="breakdown-label">💸 Budget Score</span>
            <span class="breakdown-value green">${neighborhood.scores.cost.toFixed(1)}</span>
          </div>
          <div class="breakdown-row">
            <span class="breakdown-label">🍲 Food/Messes</span>
            <span class="breakdown-value green">${neighborhood.scores.food.toFixed(1)}</span>
          </div>
        </div>
      </div>

      <!-- Verified Accommodation Listings Snippet -->
      <div class="verified-listings-section">
        <div class="listings-title-bar">
          <h4>🏠 Verified Housing Options (No Brokerage)</h4>
          <span style="font-size: 0.8rem; color: var(--text-muted);">${localProps.length} spaces matching</span>
        </div>
        <div class="horizontal-listings">
          ${localProps.map(prop => `
            <div class="property-card">
              <div class="property-img-wrapper" style="background-image: url('${prop.image}')">
                <span class="property-badge-type">${prop.type === 'pg' ? 'PG/Hostel' : prop.type === 'shared_flat' ? 'Shared Flat' : '1RK/1BHK'}</span>
                ${prop.isVerified ? '<span class="property-badge-verified">✓ Verified</span>' : ''}
              </div>
              <div class="property-details">
                <div>
                  <h5>${prop.title}</h5>
                  <p class="property-rent">₹${prop.rent.toLocaleString("en-IN")}/mo</p>
                  <div class="property-amenities">
                    ${prop.amenities.slice(0, 3).map(a => `<span class="amenity-tag">${a}</span>`).join("")}
                  </div>
                </div>
                <div class="property-contact">
                  <span class="property-contact-name">${prop.sharing} sharing • ${prop.genderAllowed}</span>
                  <button class="btn-contact btn-contact-owner" data-phone="${prop.contact}" data-title="${prop.title}">View Contact</button>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    card.innerHTML = cardContent;
    container.appendChild(card);
  });

  // Center and pan Leaflet map to best matching coordinate location
  if (map) {
    map.setView([centerLat, centerLng], 13);
  }

  // Attach dynamic event listeners for cards
  document.querySelectorAll(".btn-find-roommates-near").forEach(btn => {
    btn.addEventListener("click", () => {
      const area = btn.getAttribute("data-area");
      resetFlatmateFilters();
      switchScreen("flatmates-screen");
    });
  });

  document.querySelectorAll(".btn-chat-helper").forEach(btn => {
    btn.addEventListener("click", () => {
      const topic = btn.getAttribute("data-topic");
      initiateAiQuery(`Tell me about renting and living in ${topic}`);
    });
  });

  document.querySelectorAll(".btn-contact-owner").forEach(btn => {
    btn.addEventListener("click", () => {
      const phone = btn.getAttribute("data-phone");
      const title = btn.getAttribute("data-title");
      alert(`🔑 Owner Contact for "${title}":\nPhone: ${phone}\n(MoveEasy Verified - No Broker Fees)`);
    });
  });
}

// 5. Roommate Matchmaking & Score Logic
function initFlatmates() {
  const compSelect = document.getElementById("flatmate-filter-company");
  const collSelect = document.getElementById("flatmate-filter-college");
  const langSelect = document.getElementById("flatmate-filter-lang");
  const genSelect = document.getElementById("flatmate-filter-gender");
  const clearBtn = document.getElementById("btn-clear-flatmate-filters");

  const triggerFilter = () => {
    currentState.flatmateFilters.company = compSelect.value;
    currentState.flatmateFilters.college = collSelect.value;
    currentState.flatmateFilters.language = langSelect.value;
    currentState.flatmateFilters.gender = genSelect.value;
    renderFlatmates();
  };

  compSelect.addEventListener("change", triggerFilter);
  collSelect.addEventListener("change", triggerFilter);
  langSelect.addEventListener("change", triggerFilter);
  genSelect.addEventListener("change", triggerFilter);

  clearBtn.addEventListener("click", () => {
    resetFlatmateFilters();
    renderFlatmates();
  });
}

function resetFlatmateFilters() {
  currentState.flatmateFilters = {
    company: "all",
    college: "all",
    language: "all",
    gender: "all"
  };

  const compSelect = document.getElementById("flatmate-filter-company");
  const collSelect = document.getElementById("flatmate-filter-college");
  const langSelect = document.getElementById("flatmate-filter-lang");
  const genSelect = document.getElementById("flatmate-filter-gender");

  if (compSelect) compSelect.value = "all";
  if (collSelect) collSelect.value = "all";
  if (langSelect) langSelect.value = "all";
  if (genSelect) genSelect.value = "all";
}

// Computes roommate score against active persona profile
function calculateMatchScore(flatmate, activeProfile) {
  let score = 55; // Base profile alignment

  // Company Match (+35%)
  if (flatmate.company.toLowerCase() === activeProfile.company.toLowerCase()) {
    score += 30;
  } else if (flatmate.company !== "None" && activeProfile.company !== "None") {
    score += 10; // same sector/generic
  }

  // College Match (+30%)
  if (flatmate.college.toLowerCase() === activeProfile.college.toLowerCase()) {
    score += 25;
  }

  // Language alignment (+15%)
  const flatmateLangs = flatmate.language.split(",").map(l => l.trim().toLowerCase());
  const activeLang = activeProfile.language.toLowerCase();
  if (flatmateLangs.includes(activeLang)) {
    score += 15;
  }

  // Food alignment (+10%)
  if (flatmate.food === activeProfile.food || flatmate.food === "any" || activeProfile.food === "any") {
    score += 10;
  }

  // Cap at 99%
  return Math.min(score, 99);
}

function renderFlatmates() {
  const container = document.getElementById("flatmate-grid-container");
  if (!container) return;

  container.innerHTML = "";

  const activeProfile = personas[currentState.activePersona];

  // Filter mock profiles
  const filteredList = mockDb.flatmates.filter(fm => {
    const filters = currentState.flatmateFilters;

    if (filters.company !== "all" && fm.company !== filters.company) return false;
    if (filters.college !== "all" && fm.college !== filters.college) return false;
    if (filters.gender !== "all" && fm.gender !== filters.gender) return false;

    if (filters.language !== "all") {
      const fmLangs = fm.language.split(",").map(l => l.trim().toLowerCase());
      if (!fmLangs.includes(filters.language.toLowerCase())) return false;
    }

    return true;
  });

  // Calculate scores and sort
  const scoredList = filteredList.map(fm => {
    return {
      ...fm,
      matchScore: calculateMatchScore(fm, activeProfile)
    };
  }).sort((a, b) => b.matchScore - a.matchScore);

  if (scoredList.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">
        <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">No flatmates match the selected criteria.</p>
        <span style="font-size: 0.9rem; color: var(--text-muted);">Try resetting filters or changing your demo persona.</span>
      </div>
    `;
    return;
  }

  scoredList.forEach(fm => {
    const isConnected = currentState.connectionsList.includes(fm.id);

    const card = document.createElement("div");
    card.className = "flatmate-card";

    let cardContent = `
      <div>
        <span class="match-percentage">${fm.matchScore}% Match</span>
        
        <div class="flatmate-header">
          <div class="flatmate-avatar" style="background-image: url('${fm.avatar}')"></div>
          <div class="flatmate-meta">
            <h4>${fm.name} ${fm.verified ? '<span class="verified-tick" title="Verified Professional">✓</span>' : ''}</h4>
            <p>${fm.role}</p>
          </div>
        </div>

        <div class="flatmate-tags">
          <span class="flatmate-tag company">🏢 ${fm.company}</span>
          <span class="flatmate-tag college">🎓 ${fm.college}</span>
          <span class="flatmate-tag">🗣️ ${fm.language}</span>
          <span class="flatmate-tag">${fm.food === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}</span>
        </div>

        <p class="flatmate-bio">"${fm.bio}"</p>
      </div>

      <div class="flatmate-footer">
        <div class="flatmate-budget">
          <span>Max Budget</span>
          <p>₹${fm.budget.toLocaleString("en-IN")}/mo</p>
        </div>
        <button class="btn-connect ${isConnected ? 'connected' : ''}" data-id="${fm.id}">
          ${isConnected ? 'Connected' : 'Connect'}
        </button>
      </div>
    `;

    card.innerHTML = cardContent;
    container.appendChild(card);
  });

  // Attach connection buttons event listeners
  document.querySelectorAll(".btn-connect").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (currentState.connectionsList.includes(id)) return;

      // Add connection
      currentState.connectionsList.push(id);
      btn.textContent = "Connected";
      btn.classList.add("connected");

      // Pre-seed conversation log
      const roommate = mockDb.flatmates.find(f => f.id === id);
      if (!currentState.chatLogs[id]) {
        currentState.chatLogs[id] = [
          { sender: "roommate", text: `Hey ${activeProfile.name}! Thanks for connecting. I saw you are also relocating for ${activeProfile.company}. Let's find a flat together!`, time: "Just Now" }
        ];
      }

      alert(`🤝 Connection Request Approved!\n${roommate.name} is now added to your Inbox in the Chat tab.`);
    });
  });
}

// 6. Conversations & AI Chat controller
function initChat() {
  const sendBtn = document.getElementById("btn-send-message");
  const inputEl = document.getElementById("chat-message-input");

  sendBtn.addEventListener("click", () => {
    sendUserMessage();
  });

  inputEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendUserMessage();
    }
  });

  // Premium pass purchase simulation
  const premPassBtn = document.getElementById("btn-premium-pass");
  if (premPassBtn) {
    premPassBtn.addEventListener("click", () => {
      alert("🎟️ MoveEasy Match Pass Activated!\nEnjoy unlimited flatmate messages and verified PG landlord contact cards!");
    });
  }
}

function renderChatList() {
  const container = document.getElementById("chat-list-container");
  if (!container) return;

  container.innerHTML = "";

  // 1. Render AI Assistant Item
  const aiActive = currentState.activeChatId === "ai-assistant";
  const aiLi = document.createElement("li");
  aiLi.className = `chat-item ${aiActive ? 'active' : ''}`;
  aiLi.innerHTML = `
    <div class="chat-item-avatar ai-assistant">AI</div>
    <div class="chat-item-info">
      <div class="chat-item-name">AI Local Guide <span class="chat-item-time">Active</span></div>
      <div class="chat-item-preview">Ask about routes, rent templates...</div>
    </div>
  `;
  aiLi.addEventListener("click", () => {
    currentState.activeChatId = "ai-assistant";
    renderChatList();
    renderChatMessages();
  });
  container.appendChild(aiLi);

  // 2. Render other connected flatmates
  currentState.connectionsList.forEach(id => {
    if (id === "ai-assistant") return;

    const roommate = mockDb.flatmates.find(f => f.id === id);
    if (!roommate) return;

    const isActive = currentState.activeChatId === id;
    const logs = currentState.chatLogs[id] || [];
    const lastMsg = logs.length > 0 ? logs[logs.length - 1].text : "No messages yet";

    const li = document.createElement("li");
    li.className = `chat-item ${isActive ? 'active' : ''}`;
    li.innerHTML = `
      <div class="chat-item-avatar" style="background-image: url('${roommate.avatar}')">
        <span class="chat-status-dot"></span>
      </div>
      <div class="chat-item-info">
        <div class="chat-item-name">${roommate.name} <span class="chat-item-time">Online</span></div>
        <div class="chat-item-preview">${lastMsg}</div>
      </div>
    `;

    li.addEventListener("click", () => {
      currentState.activeChatId = id;
      renderChatList();
      renderChatMessages();
    });

    container.appendChild(li);
  });
}

function renderChatMessages() {
  const header = document.getElementById("chat-window-header-info");
  const panel = document.getElementById("chat-messages-panel");
  if (!header || !panel) return;

  panel.innerHTML = "";

  const activeId = currentState.activeChatId;

  // Render Header Details
  if (activeId === "ai-assistant") {
    header.innerHTML = `
      <div class="chat-window-avatar ai-assistant">AI</div>
      <div class="chat-window-meta">
        <h4>AI Relocation Assistant</h4>
        <p>Online • Local Bengaluru Guide</p>
      </div>
    `;
  } else {
    const roommate = mockDb.flatmates.find(f => f.id === activeId);
    header.innerHTML = `
      <div class="chat-window-avatar" style="background-image: url('${roommate.avatar}')"></div>
      <div class="chat-window-meta">
        <h4>${roommate.name}</h4>
        <p>Online • Matches ${roommate.college} / ${roommate.company}</p>
      </div>
    `;
  }

  // Render Log bubbles
  const messages = currentState.chatLogs[activeId] || [];
  messages.forEach(msg => {
    const isSent = msg.sender === "user";
    const wrapper = document.createElement("div");
    wrapper.className = `msg-wrapper ${isSent ? 'sent' : 'received'}`;

    wrapper.innerHTML = `
      <div class="msg-bubble">${msg.text}</div>
      <span class="msg-time">${msg.time}</span>
    `;
    panel.appendChild(wrapper);
  });

  // Scroll to bottom
  panel.scrollTop = panel.scrollHeight;
}

function sendUserMessage() {
  const input = document.getElementById("chat-message-input");
  if (!input || !input.value.trim()) return;

  const text = input.value.trim();
  const activeId = currentState.activeChatId;
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Add to log
  if (!currentState.chatLogs[activeId]) {
    currentState.chatLogs[activeId] = [];
  }
  currentState.chatLogs[activeId].push({ sender: "user", text, time });

  // Clear input & refresh
  input.value = "";
  renderChatMessages();
  renderChatList(); // Updates list preview

  // Trigger simulated Response
  if (activeId === "ai-assistant") {
    simulateAiResponse(text);
  } else {
    simulateRoommateResponse(activeId, text);
  }
}

// AI response engine (checks local KB)
function simulateAiResponse(query) {
  const panel = document.getElementById("chat-messages-panel");

  // Show typing indicator
  const typingWrapper = document.createElement("div");
  typingWrapper.className = "msg-wrapper received";
  typingWrapper.id = "chat-typing-indicator";
  typingWrapper.innerHTML = `<div class="msg-bubble" style="opacity: 0.6;">AI is typing...</div>`;
  panel.appendChild(typingWrapper);
  panel.scrollTop = panel.scrollHeight;

  setTimeout(() => {
    // Remove typing
    const indicator = document.getElementById("chat-typing-indicator");
    if (indicator) indicator.remove();

    // Compute answer
    let answer = mockDb.aiKnowledgeBase.general;
    const lower = query.toLowerCase();

    if (lower.includes("airport") || lower.includes("travel") || lower.includes("buses") || lower.includes("bmtc")) {
      answer = mockDb.aiKnowledgeBase.airport;
    } else if (lower.includes("agreement") || lower.includes("rent") || lower.includes("deposit") || lower.includes("legal")) {
      answer = mockDb.aiKnowledgeBase.agreement;
    } else if (lower.includes("furniture") || lower.includes("rentomojo") || lower.includes("second-hand")) {
      answer = mockDb.aiKnowledgeBase.furniture;
    } else if (lower.includes("safety") || lower.includes("safe") || lower.includes("girls")) {
      answer = mockDb.aiKnowledgeBase.safety;
    } else if (lower.includes("living in") || lower.includes("about renting in")) {
      const parts = query.split(/living in|renting in/i);
      const targetArea = parts.length > 1 ? parts[1].trim() : "this area";
      answer = `🏡 Living in ${targetArea} is highly recommended! The average rental ranges from ₹10k to ₹18k for shared spaces. It has an active student/fresher community, multiple mess outlets, and safe streets. Metro transit connectivity is highly convenient for daily office commutes.`;
    }

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    currentState.chatLogs["ai-assistant"].push({ sender: "ai", text: answer, time });
    renderChatMessages();
    renderChatList();
  }, 1000);
}

// Flatmate chatbot auto-reply simulator
function simulateRoommateResponse(roommateId, userMsg) {
  const panel = document.getElementById("chat-messages-panel");

  // Show typing indicator
  const typingWrapper = document.createElement("div");
  typingWrapper.className = "msg-wrapper received";
  typingWrapper.id = "chat-typing-indicator";
  typingWrapper.innerHTML = `<div class="msg-bubble" style="opacity: 0.6;">Typing...</div>`;
  panel.appendChild(typingWrapper);
  panel.scrollTop = panel.scrollHeight;

  setTimeout(() => {
    // Remove typing
    const indicator = document.getElementById("chat-typing-indicator");
    if (indicator) indicator.remove();

    const roommate = mockDb.flatmates.find(f => f.id === roommateId);

    // Custom friendly roommate replies
    const replies = [
      `Awesome! I think BTM Layout or HSR Layout is perfect for our budget. Should we go flat-hunting next weekend?`,
      `Yeah, that makes sense. I prefer a vegetarian kitchen as well. Let's look for a 2BHK.`,
      `Definitely! I work normal day shifts, so no noise issues at night. When are you planning to reach Bangalore?`,
      `Sounds good to me. Let's chat more on this.`
    ];

    let replyText = replies[Math.floor(Math.random() * replies.length)];
    if (userMsg.toLowerCase().includes("budget") || userMsg.toLowerCase().includes("rent")) {
      replyText = `Yeah, my maximum budget is ₹${roommate.budget}. Sharing a 2BHK flat or checking out a verified premium PG should be within our budget.`;
    } else if (userMsg.toLowerCase().includes("when") || userMsg.toLowerCase().includes("reach") || userMsg.toLowerCase().includes("joining")) {
      replyText = `I am planning to move into the accommodation by ${roommate.joiningDate}. It would be perfect if we could secure it a few days earlier.`;
    }

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    currentState.chatLogs[roommateId].push({ sender: "roommate", text: replyText, time });
    renderChatMessages();
    renderChatList();
  }, 1500);
}

// Direct interface trigger for search items on dashboard
function initiateAiQuery(queryText) {
  switchScreen("chat-screen");
  currentState.activeChatId = "ai-assistant";
  renderChatList();

  // Set text in chat box
  const input = document.getElementById("chat-message-input");
  if (input) {
    input.value = queryText;
    sendUserMessage();
  }
}

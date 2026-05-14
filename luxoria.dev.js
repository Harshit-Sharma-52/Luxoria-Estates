(() => {
  // src/config/index.js
  var CONFIG = {
    API_BASE: "/.netlify/functions",
    POLL_INTERVAL: 3e4,
    RETRY_MAX: 3,
    RETRY_DELAY: 1e3,
    LISTINGS_PER_PAGE: 6,
    CAROUSEL_INTERVAL: 4500,
    CACHE_KEY: "luxoria_cache",
    CACHE_TTL: 15e3,
    AUTH_USER_KEY: "luxoria_user",
    AUTH_TOKEN_KEY: "luxoria_token",
    PROPERTIES_LOCAL_KEY: "luxoria_properties",
    CREDENTIALS: {
      username: "luxoria.india",
      password: "luxoria@123"
    },
    FALLBACK_IMAGE: "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%2312121e%22 width=%22400%22 height=%22300%22/%3E%3Ctext fill=%22%23707080%22 font-family=%22Inter%22 font-size=%2216%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ELuxoria Estate%3C/text%3E%3C/svg%3E"
  };

  // src/components/loader.js
  function initLoader() {
    const loader = document.getElementById("loader");
    const barFill = document.querySelector(".loader-bar-fill");
    if (!loader || !barFill) return;
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 8 + 2;
      if (progress > 100) progress = 100;
      barFill.style.width = progress + "%";
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          loader.classList.add("hidden");
          document.body.style.overflow = "";
        }, 400);
      }
    }, 120);
  }

  // src/components/particles.js
  function initHeroParticles() {
    const container = document.getElementById("heroParticles");
    if (!container) return;
    for (let i = 0; i < 20; i++) {
      const p = document.createElement("div");
      p.className = "hero-particle";
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDelay = Math.random() * 15 + "s";
      p.style.animationDuration = 12 + Math.random() * 10 + "s";
      p.style.width = 2 + Math.random() * 3 + "px";
      p.style.height = p.style.width;
      container.appendChild(p);
    }
  }

  // src/data/properties.js
  var propertiesData = [
    { id: 1, title: "Skyline Penthouse", location: "Dubai Marina, UAE", price: 125e5, priceLabel: "$12.5M", beds: 5, baths: 6, sqft: 6500, type: "sale", category: "luxury", tag: "featured", image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?w=800", color: "linear-gradient(135deg, #1a1a2e, #16213e)", description: "Ultra-premium penthouse with panoramic ocean views, private infinity pool, and smart home automation throughout. Features a private cinema, wine cellar, and rooftop garden.", features: ["Infinity Pool", "Smart Home", "Cinema Room", "Wine Cellar", "Rooftop Garden", "Private Elevator"], year: 2025, agent: 1 },
    { id: 2, title: "Villa Azure", location: "French Riviera, France", price: 89e5, priceLabel: "$8.9M", beds: 6, baths: 5, sqft: 5800, type: "sale", category: "luxury", tag: "featured", image: "https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?w=800", color: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)", description: "Mediterranean masterpiece with private beach access, infinity-edge pool, and terraced gardens. Designed by renowned architect Jean-Pierre Moreau.", features: ["Beach Access", "Infinity Pool", "Terraced Gardens", "Wine Cellar", "Helipad", "Guest House"], year: 2024, agent: 2 },
    { id: 3, title: "The Glass Pavilion", location: "Beverly Hills, CA", price: 152e5, priceLabel: "$15.2M", beds: 7, baths: 8, sqft: 8200, type: "sale", category: "luxury", tag: "featured", image: "https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?w=800", color: "linear-gradient(135deg, #2d3436, #636e72)", description: "Floor-to-ceiling glass architectural wonder with canyon views. Features a world-class art gallery, spa wing, and 12-car garage.", features: ["Art Gallery", "Spa Wing", "12-Car Garage", "Home Theater", "Wine Room", "Tennis Court"], year: 2025, agent: 3 },
    { id: 4, title: "Crown Tower Residence", location: "Manhattan, NY", price: 228e5, priceLabel: "$22.8M", beds: 4, baths: 5, sqft: 4800, type: "sale", category: "luxury", tag: "featured", image: "https://images.pexels.com/photos/4477489/pexels-photo-4477489.jpeg?w=800", color: "linear-gradient(135deg, #0a0a0a, #1a1a2e)", description: "Sky-high duplex penthouse in the iconic Crown Tower. 360-degree views of Central Park and the Manhattan skyline. Private rooftop terrace.", features: ["360\xB0 Views", "Rooftop Terrace", "Private Pool", "Butler Service", "Wine Cellar", "Valet Parking"], year: 2025, agent: 1 },
    { id: 5, title: "Oceanfront Estate", location: "Malibu, CA", price: 185e5, priceLabel: "$18.5M", beds: 6, baths: 7, sqft: 7200, type: "sale", category: "luxury", tag: "new", image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?w=800", color: "linear-gradient(135deg, #1a2a3a, #2c4a6e)", description: "Direct oceanfront estate with private beach, outdoor entertainment deck, and resort-style pool. Every room captures the Pacific sunset.", features: ["Private Beach", "Ocean Views", "Resort Pool", "Outdoor Kitchen", "Fire Pit", "Surf Shack"], year: 2024, agent: 2 },
    { id: 6, title: "Heritage Manor", location: "London, UK", price: 95e5, priceLabel: "\xA39.5M", beds: 8, baths: 6, sqft: 9800, type: "sale", category: "luxury", tag: "featured", image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?w=800", color: "linear-gradient(135deg, #2c1810, #4a2820)", description: "Georgian manor house in Kensington, meticulously restored with modern luxury. Features a private garden, library, and staff quarters.", features: ["Private Garden", "Library", "Staff Quarters", "Wine Cellar", "Home Gym", "Gated Entry"], year: 2025, agent: 3 },
    { id: 7, title: "Modern Hilltop Villa", location: "Santorini, Greece", price: 68e5, priceLabel: "\u20AC6.8M", beds: 5, baths: 4, sqft: 4200, type: "sale", category: "luxury", tag: "new", image: "https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?w=800", color: "linear-gradient(135deg, #0a1628, #1a2a4a)", description: "Minimalist villa carved into the Santorini cliffs. Iconic blue-domed views, private infinity pool, and underground wine cave.", features: ["Caldera Views", "Infinity Pool", "Wine Cave", "Private Terrace", "Outdoor Cinema", "Helipad"], year: 2024, agent: 1 },
    { id: 8, title: "The Platinum Suite", location: "Monte Carlo, Monaco", price: 35e6, priceLabel: "\u20AC35M", beds: 4, baths: 5, sqft: 5500, type: "sale", category: "luxury", tag: "featured", image: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?w=800", color: "linear-gradient(135deg, #0d0d0d, #1a1a2e, #0d0d0d)", description: "The most exclusive residence in Monte Carlo. Private rooftop helipad, gold-leaf finishes, and direct harbor access for superyachts.", features: ["Helipad", "Harbor Access", "Gold Finishes", "Private Spa", "Concierge", "Bulletproof Glass"], year: 2025, agent: 2 },
    { id: 9, title: "Greenwich Sanctuary", location: "Greenwich, CT", price: 72e5, priceLabel: "$7.2M", beds: 5, baths: 4, sqft: 6200, type: "sale", category: "luxury", tag: "new", image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?w=800", color: "linear-gradient(135deg, #1a2a1a, #2a4a2a)", description: "Wooded estate with Japanese-inspired architecture. Indoor/outdoor living, koi pond, meditation garden, and organic farm-to-table greenhouse.", features: ["Japanese Garden", "Koi Pond", "Meditation Room", "Greenhouse", "Tea House", "Guest Pavilion"], year: 2024, agent: 3 },
    { id: 10, title: "Sky Garden Loft", location: "Tokyo, Japan", price: 58e5, priceLabel: "\xA5850M", beds: 3, baths: 3, sqft: 2800, type: "sale", category: "modern", tag: "new", image: "https://images.pexels.com/photos/21787/pexels-photo-21787.jpeg?w=800", color: "linear-gradient(135deg, #0a0a12, #1a1a2e, #2a2a4e)", description: "Avant-garde penthouse in Roppongi Hills. Automated everything, private sky garden, and panoramic views of Mount Fuji on clear days.", features: ["Sky Garden", "Automation", "Fuji Views", "Private Onsen", "Sake Bar", "Art Wall"], year: 2025, agent: 1 },
    { id: 11, title: "Riviera Dream Villa", location: "Amalfi Coast, Italy", price: 12e6, priceLabel: "\u20AC12M", beds: 6, baths: 5, sqft: 6800, type: "sale", category: "luxury", tag: "featured", image: "https://images.pexels.com/photos/261101/pexels-photo-261101.jpeg?w=800", color: "linear-gradient(135deg, #1a0a0a, #2a1a1a, #3a2a1a)", description: "Restored 18th-century villa overlooking the Tyrrhenian Sea. Lemon groves, private cove, and frescoed ceilings by Italian masters.", features: ["Private Cove", "Lemon Groves", "Frescoes", "Infinity Pool", "Boat Dock", "Olive Grove"], year: 2024, agent: 2 },
    { id: 12, title: "The Presidential Suite", location: "Marina Bay, Singapore", price: 21e6, priceLabel: "S$28M", beds: 4, baths: 5, sqft: 5200, type: "sale", category: "modern", tag: "featured", image: "https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?w=800", color: "linear-gradient(135deg, #0a1a2a, #1a2a4a, #0a1a2a)", description: "Three-story super-penthouse in Marina Bay. Private infinity pool suspended 280 meters above the city. Fully staffed 24/7 concierge.", features: ["Sky Pool", "City Views", "24/7 Concierge", "Private Gym", "Home Spa", "Smart Glass"], year: 2025, agent: 3 }
  ];

  // src/state/properties.js
  var cached = null;
  function getProperties() {
    if (cached && cached.length > 0) return cached;
    if (window.__remoteProperties && window.__remoteProperties.length > 0) {
      cached = window.__remoteProperties;
      saveToLocalStorage(cached);
      return cached;
    }
    const stored = loadFromLocalStorage();
    if (stored && stored.length > 0) {
      cached = stored;
      return cached;
    }
    cached = propertiesData;
    return cached;
  }
  function loadFromLocalStorage() {
    try {
      const data = localStorage.getItem(CONFIG.PROPERTIES_LOCAL_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
    }
    return null;
  }
  function saveToLocalStorage(props) {
    try {
      localStorage.setItem(CONFIG.PROPERTIES_LOCAL_KEY, JSON.stringify(props));
    } catch (e) {
    }
  }
  function getPropertyById(id) {
    return getProperties().find((p) => p.id === id);
  }
  function setRemoteProperties(props) {
    window.__remoteProperties = props;
    cached = props;
    saveToLocalStorage(props);
  }
  function addProperty(prop) {
    const props = getProperties();
    const maxId = Math.max(...props.map((p) => p.id), 0);
    prop.id = prop.id || maxId + 1;
    props.unshift(prop);
    cached = props;
    saveToLocalStorage(props);
  }
  function updateProperty(id, updates) {
    const props = getProperties();
    const idx = props.findIndex((p) => p.id === id);
    if (idx > -1) {
      Object.assign(props[idx], updates);
      cached = props;
      saveToLocalStorage(props);
    }
  }
  function removeProperty(id) {
    const props = getProperties();
    const idx = props.findIndex((p) => p.id === id);
    if (idx > -1) {
      props.splice(idx, 1);
      cached = props;
      saveToLocalStorage(props);
    }
  }

  // src/state/enquiries.js
  var enquiryData = [
    { name: "Rajesh Sharma", email: "rajesh@example.com", property: "Skyline Penthouse", date: "May 10, 2026", msg: "Interested in a private viewing this weekend." },
    { name: "Priya Patel", email: "priya@example.com", property: "Villa Azure", date: "May 8, 2026", msg: "Please share floor plans and pricing details." },
    { name: "James Miller", email: "james@example.com", property: "The Pinnacle", date: "May 5, 2026", msg: "Is this property available for international buyers?" }
  ];
  function getEnquiries() {
    return enquiryData;
  }
  function addEnquiry(enquiry) {
    enquiryData.unshift(enquiry);
  }
  function getEnquiryByIdx(idx) {
    return enquiryData[idx];
  }

  // src/services/api.js
  var __requestCount = 0;
  var __lastRequestTime = 0;
  async function throttleRequest() {
    const now = Date.now();
    const elapsed = now - __lastRequestTime;
    if (elapsed < 100) {
      await new Promise((r) => setTimeout(r, 100 - elapsed));
    }
    __lastRequestTime = Date.now();
    __requestCount++;
  }
  async function fetchWithRetry(url, options, retries = CONFIG.RETRY_MAX) {
    let lastErr;
    for (let i = 0; i < retries; i++) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1e4);
        const res = await fetch(url, { ...options, signal: controller.signal });
        clearTimeout(timeoutId);
        if (!res.ok) {
          const text = await res.text();
          try {
            return JSON.parse(text);
          } catch {
            return { error: `HTTP ${res.status}` };
          }
        }
        return await res.json();
      } catch (err) {
        lastErr = err;
        if (i < retries - 1) {
          await new Promise((r) => setTimeout(r, CONFIG.RETRY_DELAY * (i + 1)));
        }
      }
    }
    throw lastErr;
  }
  async function apiPost(endpoint, data) {
    await throttleRequest();
    try {
      return await fetchWithRetry(`${CONFIG.API_BASE}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
    } catch (err) {
      console.error(`API POST /${endpoint} error:`, err);
      if (endpoint === "properties") {
        return { success: false, error: "Server unavailable. Changes saved locally." };
      }
      return simulatePost(endpoint, data);
    }
  }
  async function apiGet(endpoint, options) {
    if (options?.cacheKey) {
      const cached2 = localStorage.getItem(CONFIG.CACHE_KEY + "_" + options.cacheKey);
      if (cached2) {
        const parsed = JSON.parse(cached2);
        if (parsed.timestamp && Date.now() - parsed.timestamp < CONFIG.CACHE_TTL) {
          return parsed.data;
        }
      }
    }
    await throttleRequest();
    try {
      const data = await fetchWithRetry(`${CONFIG.API_BASE}/${endpoint}`, { headers: {} });
      if (options?.cacheKey && data) {
        localStorage.setItem(CONFIG.CACHE_KEY + "_" + options.cacheKey, JSON.stringify({
          data,
          timestamp: Date.now()
        }));
      }
      return data;
    } catch (err) {
      console.error(`API GET /${endpoint} error:`, err);
      if (endpoint === "properties") return { properties: [] };
      return { error: "Network error." };
    }
  }
  function simulatePost(endpoint, data) {
    const messages = {
      contact: "Thank you! Our team will contact you within 24 hours.",
      booking: "Consultation booked successfully. We'll confirm shortly.",
      newsletter: "Welcome to Luxoria Estates! Check your inbox for exclusive property insights.",
      inquiry: "Thank you! Our luxury advisors will respond shortly.",
      auth: null
    };
    if (endpoint === "auth") {
      const valid = data.username === CONFIG.CREDENTIALS.username && data.password === CONFIG.CREDENTIALS.password;
      return valid ? { success: true, user: { username: CONFIG.CREDENTIALS.username, name: "Luxoria Admin", role: "admin" }, token: btoa("mock-token") } : { error: "Invalid credentials" };
    }
    if (endpoint === "properties") {
      return { success: true, message: `Property ${data.action} simulated locally.` };
    }
    return { success: true, message: messages[endpoint] || "Request submitted successfully." };
  }

  // src/utils/imageUtils.js
  function normalizeImageUrl(url) {
    if (!url || typeof url !== "string") return null;
    const trimmed = url.trim();
    if (!trimmed || trimmed === "null" || trimmed === "undefined") return null;
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
    if (trimmed.startsWith("//")) return "https:" + trimmed;
    return null;
  }
  function convertGoogleDriveUrl(url) {
    if (!url) return null;
    const match = url.match(/[?&]id=([^&]+)/);
    if (match) return `https://drive.google.com/uc?export=view&id=${match[1]}`;
    const fileMatch = url.match(/\/d\/([^/]+)/);
    if (fileMatch) return `https://drive.google.com/uc?export=view&id=${fileMatch[1]}`;
    return url;
  }
  function getImageUrl(url) {
    const parsed = normalizeImageUrl(url);
    if (!parsed) return CONFIG.FALLBACK_IMAGE;
    if (parsed.includes("drive.google.com") || parsed.includes("drive.usercontent.google.com")) {
      return convertGoogleDriveUrl(parsed);
    }
    return parsed;
  }
  function createPropertyImageHTML(data) {
    if (!data) return "";
    const imgUrl = getImageUrl(data.image);
    const hasImage = imgUrl !== CONFIG.FALLBACK_IMAGE && imgUrl !== null;
    if (hasImage) {
      return `<img src="${imgUrl}" alt="${data.title || "Luxury property"}" class="prop-img" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" style="object-fit:cover;width:100%;height:100%;"><div class="img-fallback" style="display:none;width:100%;height:100%;background:${data.color || "linear-gradient(135deg, #1a1a2e, #16213e)"};align-items:center;justify-content:center;"><span style="font-size:40px;opacity:0.3;">\u{1F3DB}\uFE0F</span></div>`;
    }
    return `<div class="prop-img" style="background:${data.color || "linear-gradient(135deg, #1a1a2e, #16213e)"};display:flex;align-items:center;justify-content:center;"><span style="font-size:40px;opacity:0.3;">\u{1F3DB}\uFE0F</span></div>`;
  }

  // src/components/property-modal.js
  function openPropertyDetail(id) {
    const data = getPropertyById(id);
    if (!data) return;
    const overlay = document.getElementById("propertyOverlay");
    const body = document.getElementById("propertyDetailBody");
    const imgUrl = getImageUrl(data.image);
    const hasImage = imgUrl !== null;
    body.innerHTML = `
    <div class="property-detail-grid">
      <div>
        <div class="property-detail-gallery">
          ${hasImage ? `<img src="${imgUrl}" alt="${data.title}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div style="display:none;width:100%;height:100%;background:${data.color};align-items:center;justify-content:center;"><span style="font-size:64px;opacity:0.3;">\u{1F3DB}\uFE0F</span></div>` : `<div style="width:100%;height:100%;background:${data.color};display:flex;align-items:center;justify-content:center;"><span style="font-size:64px;opacity:0.3;">\u{1F3DB}\uFE0F</span></div>`}
        </div>
        <div class="property-detail-price">${data.priceLabel}</div>
        <h2 class="property-detail-title">${data.title}</h2>
        <div class="property-detail-location">\u{1F4CD} ${data.location}</div>
        <div class="property-detail-specs">
          <div class="property-detail-spec">
            <span class="property-detail-spec-value">${data.beds}</span>
            <span class="property-detail-spec-label">Bedrooms</span>
          </div>
          <div class="property-detail-spec">
            <span class="property-detail-spec-value">${data.baths}</span>
            <span class="property-detail-spec-label">Bathrooms</span>
          </div>
          <div class="property-detail-spec">
            <span class="property-detail-spec-value">${data.sqft ? data.sqft.toLocaleString() : "N/A"}</span>
            <span class="property-detail-spec-label">Sq Ft</span>
          </div>
        </div>
        <p class="property-detail-desc">${data.description || ""}</p>
        ${data.features ? `<div class="property-detail-features">${data.features.map((f) => `<span class="property-detail-feature">${f}</span>`).join("")}</div>` : ""}
        <button class="btn-primary" onclick="closePropertyDetail(); navigateTo('page-booking');" style="margin-top: 10px;">
          \u{1F4C5} Book a Viewing
        </button>
      </div>
      <div>
        <div style="padding: 24px; background: var(--carbon-medium); border-radius: 16px; border: 1px solid var(--metal-dark);">
          <h3 style="font-family: 'Playfair Display', serif; font-size: 18px; margin-bottom: 16px;">Request Information</h3>
          <div class="form-group">
            <label>Your Name</label>
            <input type="text" id="inqName" placeholder="Enter your name">
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" id="inqEmail" placeholder="Enter your email">
          </div>
          <div class="form-group">
            <label>Message</label>
            <textarea id="inqMsg" rows="4" placeholder="I'm interested in ${data.title || ""}..."></textarea>
          </div>
          <button class="submit-btn" onclick="sendPropertyInquiry(${data.id}, '${(data.title || "").replace(/'/g, "\\'")}', this)">Send Inquiry</button>
        </div>
      </div>
    </div>`;
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closePropertyDetail() {
    const overlay = document.getElementById("propertyOverlay");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }
  async function sendPropertyInquiry(propertyId, propertyTitle, btnEl) {
    const name = document.getElementById("inqName")?.value.trim();
    const email = document.getElementById("inqEmail")?.value.trim();
    const msg = document.getElementById("inqMsg")?.value.trim();
    if (!name || !email) {
      alert("Please enter your name and email.");
      return;
    }
    if (btnEl) {
      btnEl.textContent = "Sending...";
      btnEl.disabled = true;
    }
    const result = await apiPost("inquiry", { propertyId, propertyTitle, name, email, message: msg });
    if (result.success) {
      addEnquiry({ name, email, property: propertyTitle, date: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }), msg });
      alert(result.message);
      ["inqName", "inqEmail", "inqMsg"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
    } else {
      alert(result.error || "Failed to send inquiry.");
    }
    if (btnEl) {
      btnEl.textContent = "Send Inquiry";
      btnEl.disabled = false;
    }
  }

  // src/components/carousel.js
  var featuredIndex = 0;
  var featuredInterval = null;
  function initFeaturedCarousel() {
    const container = document.getElementById("featuredCarousel");
    const indicators = document.getElementById("featuredIndicators");
    if (!container) return;
    container.innerHTML = "";
    if (indicators) indicators.innerHTML = "";
    featuredIndex = 0;
    const featured = getProperties().filter((p) => p.tag === "featured");
    featured.forEach((data, index) => {
      const card = document.createElement("div");
      card.className = "featured-card";
      card.dataset.index = index;
      card.onclick = () => openPropertyDetail(data.id);
      card.innerHTML = `
      <div class="featured-card-inner">
        <div class="featured-card-image">
          ${createPropertyImageHTML(data)}
          <div class="featured-badge">Featured</div>
          <div class="featured-price-badge">${data.priceLabel}</div>
        </div>
        <div class="featured-card-body">
          <h3 class="featured-card-title">${data.title}</h3>
          <div class="featured-card-location">\u{1F4CD} ${data.location}</div>
          <div class="featured-card-details">
            <span class="featured-card-detail">
              <svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
              ${data.beds} Beds
            </span>
            <span class="featured-card-detail">
              <svg viewBox="0 0 24 24"><path d="M4 12h16M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M4 12l1.5-3M20 12l-1.5-3M9 21v-4a2 2 0 012-2h2a2 2 0 012 2v4"/></svg>
              ${data.baths} Baths
            </span>
            <span class="featured-card-detail">
              <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
              ${data.sqft ? data.sqft.toLocaleString() : "N/A"} sqft
            </span>
          </div>
        </div>
      </div>`;
      container.appendChild(card);
      const dot = document.createElement("div");
      dot.className = "featured-indicator" + (index === 0 ? " active" : "");
      dot.dataset.index = index;
      dot.onclick = () => goToFeatured(index);
      indicators.appendChild(dot);
    });
    updateFeaturedCarousel();
    startFeaturedAutoRotate();
  }
  function updateFeaturedCarousel() {
    const items = document.querySelectorAll(".featured-card");
    const dots = document.querySelectorAll(".featured-indicator");
    const total = items.length;
    if (total === 0) return;
    const isMobile = window.innerWidth <= 768;
    const isTablet = window.innerWidth <= 1024;
    items.forEach((item, index) => {
      let offset = index - featuredIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
      const absOffset = Math.abs(offset);
      const sign = offset < 0 ? -1 : 1;
      let s1 = 420, s2 = 620, s3 = 780;
      if (isMobile) {
        s1 = 280;
        s2 = 420;
        s3 = 550;
      } else if (isTablet) {
        s1 = 340;
        s2 = 520;
        s3 = 650;
      }
      item.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
      if (absOffset === 0) {
        item.style.transform = "translate(-50%, -50%) translateZ(0) scale(1)";
        item.style.opacity = "1";
        item.style.zIndex = "10";
      } else if (absOffset === 1) {
        item.style.transform = `translate(-50%, -50%) translateX(${sign * s1}px) translateZ(-200px) rotateY(${-sign * 30}deg) scale(${isMobile ? 0.88 : 0.85})`;
        item.style.opacity = "0.8";
        item.style.zIndex = "5";
      } else if (absOffset === 2) {
        item.style.transform = `translate(-50%, -50%) translateX(${sign * s2}px) translateZ(-350px) rotateY(${-sign * 40}deg) scale(${isMobile ? 0.75 : 0.7})`;
        item.style.opacity = "0.5";
        item.style.zIndex = "3";
      } else {
        item.style.transform = "translate(-50%, -50%) translateZ(-500px) scale(0.5)";
        item.style.opacity = "0";
        item.style.zIndex = "1";
      }
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === featuredIndex);
    });
  }
  function nextFeatured() {
    const items = document.querySelectorAll(".featured-card");
    if (items.length === 0) return;
    featuredIndex = (featuredIndex + 1) % items.length;
    updateFeaturedCarousel();
  }
  function prevFeatured() {
    const items = document.querySelectorAll(".featured-card");
    if (items.length === 0) return;
    featuredIndex = (featuredIndex - 1 + items.length) % items.length;
    updateFeaturedCarousel();
  }
  function goToFeatured(index) {
    featuredIndex = index;
    updateFeaturedCarousel();
    resetFeaturedAutoRotate();
  }
  function startFeaturedAutoRotate() {
    featuredInterval = setInterval(() => nextFeatured(), 4500);
  }
  function resetFeaturedAutoRotate() {
    clearInterval(featuredInterval);
    startFeaturedAutoRotate();
  }
  function updateCarouselOnResize() {
    updateFeaturedCarousel();
  }

  // src/components/stats.js
  function initStatsCounter() {
    const stats = document.querySelectorAll(".stat-number");
    stats.forEach((stat) => {
      const text = stat.textContent;
      const target = parseInt(text.replace(/[^0-9]/g, ""));
      if (!target) return;
      const suffix = text.replace(/[0-9]/g, "");
      let current = 0;
      const increment = Math.ceil(target / 50);
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        stat.innerHTML = current.toLocaleString() + suffix;
      }, 30);
    });
  }
  function animateHeroStats() {
    const stats = [
      { el: "statProperties", target: 500, suffix: "+" },
      { el: "statClients", target: 200, suffix: "+" },
      { el: "statCities", target: 50, suffix: "+" }
    ];
    stats.forEach((s) => {
      const el = document.getElementById(s.el);
      if (!el) return;
      let current = 0;
      const increment = Math.ceil(s.target / 40);
      const timer = setInterval(() => {
        current += increment;
        if (current >= s.target) {
          current = s.target;
          clearInterval(timer);
        }
        el.textContent = current.toLocaleString() + s.suffix;
      }, 25);
    });
  }

  // src/components/reveal.js
  function initRevealObserver() {
    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length === 0) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          if (entry.target.dataset.revealId === "stats") {
            initStatsCounter();
          }
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    reveals.forEach((el) => observer.observe(el));
  }

  // src/state/auth.js
  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(CONFIG.AUTH_USER_KEY));
    } catch {
      return null;
    }
  }
  function setSession(user, token) {
    localStorage.setItem(CONFIG.AUTH_USER_KEY, JSON.stringify(user));
    localStorage.setItem(CONFIG.AUTH_TOKEN_KEY, token);
  }
  function clearSession() {
    localStorage.removeItem(CONFIG.AUTH_USER_KEY);
    localStorage.removeItem(CONFIG.AUTH_TOKEN_KEY);
  }
  function isAuthenticated() {
    return !!getCurrentUser();
  }
  function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === "admin";
  }
  var PROTECTED_PAGES = ["page-dashboard", "page-admin", "page-saved"];
  var ADMIN_PAGES = ["page-admin"];
  function requireAuth(pageId) {
    if (!PROTECTED_PAGES.includes(pageId)) return true;
    if (!isAuthenticated()) return false;
    if (ADMIN_PAGES.includes(pageId) && !isAdmin()) return false;
    return true;
  }
  function getRedirectIntent() {
    try {
      return sessionStorage.getItem("luxoria_redirect_intent") || null;
    } catch {
      return null;
    }
  }
  function setRedirectIntent(pageId) {
    try {
      if (pageId) sessionStorage.setItem("luxoria_redirect_intent", pageId);
      else sessionStorage.removeItem("luxoria_redirect_intent");
    } catch {
    }
  }
  var AUTH_CREDENTIALS = {
    username: CONFIG.CREDENTIALS.username,
    password: CONFIG.CREDENTIALS.password
  };

  // src/components/nav.js
  function updateNavForAuth() {
    const user = getCurrentUser();
    const link = document.getElementById("navLoginLink");
    if (!link) return;
    if (user) {
      link.textContent = `\u{1F464} ${user.name}`;
      link.onclick = (e) => {
        e.preventDefault();
        if (window.navigateTo) window.navigateTo("page-dashboard");
      };
      link.style.background = "linear-gradient(135deg, #7c3aed, #d4af37)";
      link.style.color = "#fff";
      link.style.borderRadius = "25px";
      link.style.padding = "10px 20px";
    } else {
      link.textContent = "Sign In";
      link.onclick = (e) => {
        e.preventDefault();
        if (window.navigateTo) window.navigateTo("page-login");
      };
      link.style.background = "";
      link.style.color = "";
      link.style.borderRadius = "";
      link.style.padding = "";
    }
  }
  function initHeaderScroll() {
    const header = document.getElementById("header");
    if (!header) return;
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 80);
      const backToTop = document.getElementById("backToTop");
      if (backToTop) {
        backToTop.classList.toggle("visible", window.scrollY > 400);
      }
    });
  }
  window.handleNavLogin = function() {
    const user = getCurrentUser();
    if (user) {
      if (window.navigateTo) window.navigateTo("page-dashboard");
    } else {
      if (window.navigateTo) window.navigateTo("page-login");
    }
  };
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("navMenu");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", () => {
      menu.classList.toggle("active");
      toggle.classList.toggle("active");
    });
  }

  // src/pages/contact.js
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    form.onsubmit = async (e) => {
      e.preventDefault();
      const btn = form.querySelector(".submit-btn");
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      btn.textContent = "Sending...";
      btn.disabled = true;
      const result = await apiPost("contact", { name: data.name, email: data.email, phone: data.phone || "", interest: data.interest || "", message: data.message });
      if (result.success) {
        alert(result.message);
        form.reset();
      } else {
        alert(result.error || "Failed to send. Please email hello@luxoriaestates.com");
      }
      btn.textContent = "Send Message \u2192";
      btn.disabled = false;
    };
  }
  function initNewsletter() {
    const form = document.getElementById("newsletterForm");
    if (!form) return;
    form.onsubmit = async (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const email = input.value.trim();
      const result = await apiPost("newsletter", { email });
      if (result.success) {
        alert(result.message);
        input.value = "";
      } else {
        alert(result.error || "Subscription failed. Please try again.");
      }
    };
  }

  // src/pages/listings.js
  var currentFilter = "all";
  var visibleCount = 6;
  function renderListings(filter) {
    if (filter) {
      currentFilter = filter;
      visibleCount = 6;
    }
    const grid = document.getElementById("listingsGrid");
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    if (!grid) return;
    grid.innerHTML = "";
    let filtered = getProperties();
    if (currentFilter !== "all") {
      filtered = getProperties().filter((p) => p.category === currentFilter || p.type === currentFilter);
    }
    const toShow = filtered.slice(0, visibleCount);
    toShow.forEach((data) => {
      const card = document.createElement("div");
      card.className = "property-card";
      card.onclick = () => openPropertyDetail(data.id);
      card.innerHTML = `
      <div class="property-card-image">
        ${createPropertyImageHTML(data)}
        <div class="property-card-tags">
          ${data.tag === "featured" ? '<span class="property-tag featured">Featured</span>' : ""}
          <span class="property-tag ${data.type}">${data.type === "sale" ? "For Sale" : "For Rent"}</span>
          ${data.tag === "new" ? '<span class="property-tag new">New</span>' : ""}
        </div>
        <div class="property-card-price">${data.priceLabel}</div>
      </div>
      <div class="property-card-body">
        <h3 class="property-card-title">${data.title}</h3>
        <div class="property-card-location">\u{1F4CD} ${data.location}</div>
        <div class="property-card-details">
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg> ${data.beds}</span>
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><path d="M4 12h16M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M4 12l1.5-3M20 12l-1.5-3M9 21v-4a2 2 0 012-2h2a2 2 0 012 2v4"/></svg> ${data.baths}</span>
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg> ${data.sqft ? data.sqft.toLocaleString() : "N/A"}</span>
        </div>
        <button class="property-card-btn">View Details</button>
      </div>`;
      grid.appendChild(card);
    });
    if (loadMoreBtn) {
      loadMoreBtn.style.display = filtered.length > visibleCount ? "inline-block" : "none";
    }
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === currentFilter);
    });
  }
  function loadMoreListings() {
    const spinner = document.getElementById("loadMoreSpinner");
    const btn = document.getElementById("loadMoreBtn");
    if (spinner) spinner.classList.add("active");
    if (btn) btn.disabled = true;
    setTimeout(() => {
      visibleCount += 6;
      renderListings();
      if (spinner) spinner.classList.remove("active");
      if (btn) btn.disabled = false;
    }, 800);
  }

  // src/data/services.js
  var servicesData = [
    { id: 1, icon: "\u{1F3E0}", title: "Buy Luxury Homes", desc: "Curated selection of the world's most exclusive properties, from penthouses to private islands." },
    { id: 2, icon: "\u{1F4B0}", title: "Sell Premium Properties", desc: "White-glove service for sellers. We market your property to ultra-high-net-worth buyers globally." },
    { id: 3, icon: "\u{1F511}", title: "Luxury Rentals", desc: "Short and long-term rentals of elite residences, fully managed and concierge-serviced." },
    { id: 4, icon: "\u{1F3D7}\uFE0F", title: "Property Management", desc: "Comprehensive management of your luxury portfolio. 24/7 maintenance and tenant relations." },
    { id: 5, icon: "\u{1F3A8}", title: "Interior Design", desc: "World-class interior architecture and design services tailored to your aesthetic vision." },
    { id: 6, icon: "\u2696\uFE0F", title: "Legal & Advisory", desc: "Expert legal counsel for international property transactions, tax optimization, and estate planning." }
  ];

  // src/pages/services.js
  function renderServices() {
    const grid = document.getElementById("servicesGrid");
    if (!grid) return;
    grid.innerHTML = "";
    servicesData.forEach((s) => {
      const card = document.createElement("div");
      card.className = "service-card";
      card.innerHTML = `<div class="service-icon">${s.icon}</div><h3 class="service-title">${s.title}</h3><p class="service-desc">${s.desc}</p>`;
      grid.appendChild(card);
    });
  }

  // src/data/agents.js
  var agentsData = [
    { id: 1, name: "Victoria Sterling", role: "CEO & Founder", initials: "VS", specialty: "Ultra-Luxury", properties: 24, experience: 18 },
    { id: 2, name: "James Cavendish", role: "Head of Sales", initials: "JC", specialty: "International", properties: 31, experience: 14 },
    { id: 3, name: "Isabella Romano", role: "Luxury Specialist", initials: "IR", specialty: "Waterfront", properties: 19, experience: 11 }
  ];

  // src/pages/agents.js
  function renderAgents() {
    const grid = document.getElementById("agentsGrid");
    if (!grid) return;
    grid.innerHTML = "";
    agentsData.forEach((a) => {
      const card = document.createElement("div");
      card.className = "agent-card";
      card.innerHTML = `
      <div class="agent-avatar">
        ${a.initials}
        <div class="agent-avatar-ring"></div>
      </div>
      <h3 class="agent-name">${a.name}</h3>
      <div class="agent-role">${a.role}</div>
      <div class="agent-stats">
        <div class="agent-stat">
          <span class="agent-stat-value">${a.properties}</span>
          <span class="agent-stat-label">Properties</span>
        </div>
        <div class="agent-stat">
          <span class="agent-stat-value">${a.experience}</span>
          <span class="agent-stat-label">Years Exp</span>
        </div>
      </div>
      <button class="agent-contact" onclick="navigateTo('page-contact')">Contact Agent</button>`;
      grid.appendChild(card);
    });
  }

  // src/data/blog.js
  var blogData = [
    { id: 1, title: "The Future of Smart Homes in Luxury Real Estate", category: "Technology", date: "May 8, 2026", excerpt: "How AI and IoT are transforming luxury living spaces into intelligent, responsive environments.", image: null, color: "linear-gradient(135deg, #1a1a2e, #0a0a2e)" },
    { id: 2, title: "Top 10 Most Expensive Neighborhoods in 2026", category: "Market Insights", date: "May 5, 2026", excerpt: "From Monaco to Manhattan, explore the world's most coveted addresses and their record-breaking prices.", image: null, color: "linear-gradient(135deg, #2c1810, #1a0a0a)" },
    { id: 3, title: "Sustainable Luxury: Eco-Friendly Estate Design", category: "Architecture", date: "May 1, 2026", excerpt: "How the world's top architects are blending sustainability with uncompromising luxury.", image: null, color: "linear-gradient(135deg, #0a2a1a, #1a3a2a)" },
    { id: 4, title: "Navigating International Property Laws", category: "Legal", date: "Apr 28, 2026", excerpt: "Essential guide for cross-border luxury real estate investments and legal considerations.", image: null, color: "linear-gradient(135deg, #1a1a2e, #2a1a3e)" },
    { id: 5, title: "Private Islands: The Ultimate Status Symbol", category: "Luxury Living", date: "Apr 24, 2026", excerpt: "A look at the world's most exclusive private islands available for purchase in 2026.", image: null, color: "linear-gradient(135deg, #0a2a3a, #1a3a4a)" },
    { id: 6, title: "Investment Outlook: Luxury Real Estate 2026", category: "Investment", date: "Apr 20, 2026", excerpt: "Expert analysis of market trends, emerging hotspots, and ROI projections for luxury properties.", image: null, color: "linear-gradient(135deg, #0a0a1a, #1a1a2e)" }
  ];

  // src/pages/blog.js
  function renderBlog() {
    const grid = document.getElementById("blogGrid");
    if (!grid) return;
    grid.innerHTML = "";
    blogData.forEach((b) => {
      const card = document.createElement("div");
      card.className = "blog-card";
      card.innerHTML = `
      <div class="blog-image" style="background: ${b.color}; display: flex; align-items: center; justify-content: center;">
        <span style="font-size: 36px; opacity: 0.3;">\u{1F4F0}</span>
      </div>
      <div class="blog-body">
        <div class="blog-meta">
          <span class="blog-category">${b.category}</span>
          <span>${b.date}</span>
        </div>
        <h3 class="blog-title">${b.title}</h3>
        <p class="blog-excerpt">${b.excerpt}</p>
        <a class="blog-link" href="#">Read More \u2192</a>
      </div>`;
      grid.appendChild(card);
    });
  }

  // src/data/projects.js
  var projectsData = [
    { id: 1, title: "The Sapphire Tower", tag: "Ongoing", location: "Dubai", desc: "A 120-story residential tower with rotating private sky gardens and the world's highest infinity pool.", features: ["120 Stories", "Sky Gardens", "AI-Powered", "LEED Platinum"] },
    { id: 2, title: "Marina Residences", tag: "Coming Soon", location: "Miami", desc: "Fifty ultra-luxury waterfront condos with private yacht slips, designed by Zaha Hadid Architects.", features: ["Waterfront", "Yacht Slips", "Signature Design", "Private Beach"] },
    { id: 3, title: "Alpine Sanctuary", tag: "In Development", location: "Swiss Alps", desc: "Ten exclusive ski-in/ski-out chalets with private funiculars, helipads, and underground parking.", features: ["Ski Access", "Helipad", "Private Funicular", "Spa Village"] }
  ];

  // src/pages/projects.js
  function renderProjects() {
    const container = document.getElementById("projectsContainer");
    if (!container) return;
    container.innerHTML = "";
    projectsData.forEach((p, i) => {
      const item = document.createElement("div");
      item.className = "project-showcase-item";
      item.innerHTML = `
      <div class="project-showcase-image">
        <div style="width:100%;height:100%;background:${i === 0 ? "linear-gradient(135deg,#1a1a3e,#2a2a5e)" : i === 1 ? "linear-gradient(135deg,#1a2a3a,#0a3a5a)" : "linear-gradient(135deg,#1a2a1a,#0a3a2a)"};display:flex;align-items:center;justify-content:center;">
          <span style="font-size:60px;opacity:0.3;">${i === 0 ? "\u{1F3D7}\uFE0F" : i === 1 ? "\u{1F6A2}" : "\u{1F3D4}\uFE0F"}</span>
        </div>
      </div>
      <div class="project-showcase-content">
        <span class="project-showcase-tag">${p.tag}</span>
        <h3 class="project-showcase-title">${p.title}</h3>
        <p class="project-showcase-desc">${p.desc}</p>
        <div class="project-showcase-features">
          ${p.features.map((f) => `<span class="project-feature">${f}</span>`).join("")}
        </div>
      </div>`;
      container.appendChild(item);
    });
  }

  // src/pages/booking.js
  var bookingMonth = (/* @__PURE__ */ new Date()).getMonth();
  var bookingYear = (/* @__PURE__ */ new Date()).getFullYear();
  var selectedDay = null;
  var selectedTime = null;
  function renderBookingCalendar() {
    const container = document.getElementById("bookingCalendar");
    if (!container) return;
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    container.innerHTML = `
    <div class="booking-calendar">
      <div class="booking-calendar-header">
        <span class="booking-calendar-month">${monthNames[bookingMonth]} ${bookingYear}</span>
        <div class="booking-calendar-nav">
          <button class="calendar-nav-btn" onclick="prevMonth()">\u2039</button>
          <button class="calendar-nav-btn" onclick="nextMonth()">\u203A</button>
        </div>
      </div>
      <div class="calendar-weekdays">
        <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
      </div>
      <div class="calendar-days" id="calendarDays"></div>
      <div style="margin-top: 20px;">
        <label style="display:block;color:var(--text-secondary);font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;font-weight:600;">Available Time Slots</label>
        <div class="time-slots" id="timeSlots"></div>
      </div>
      <button class="submit-btn" style="margin-top: 20px;" onclick="confirmBooking()">Confirm Booking</button>
    </div>`;
    renderCalendarDays();
    renderTimeSlots();
  }
  function renderCalendarDays() {
    const daysContainer = document.getElementById("calendarDays");
    if (!daysContainer) return;
    const firstDay = new Date(bookingYear, bookingMonth, 1).getDay();
    const daysInMonth = new Date(bookingYear, bookingMonth + 1, 0).getDate();
    const today = /* @__PURE__ */ new Date();
    let html = "";
    for (let i = 0; i < firstDay; i++) html += '<div class="calendar-day other-month"></div>';
    for (let d = 1; d <= daysInMonth; d++) {
      const isPast = new Date(bookingYear, bookingMonth, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const isSelected = selectedDay === d;
      html += `<div class="calendar-day ${isPast ? "disabled" : ""} ${isSelected ? "selected" : ""}" onclick="${isPast ? "" : `selectCalendarDay(${d})`}">${d}</div>`;
    }
    daysContainer.innerHTML = html;
  }
  window.selectCalendarDay = function(day) {
    selectedDay = day;
    renderCalendarDays();
    renderTimeSlots();
  };
  function renderTimeSlots() {
    const container = document.getElementById("timeSlots");
    if (!container || !selectedDay) {
      if (container) container.innerHTML = '<div style="color:var(--text-dim);font-size:13px;padding:10px;">Please select a date first</div>';
      return;
    }
    const slots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"];
    container.innerHTML = slots.map((t) => `<div class="time-slot ${selectedTime === t ? "selected" : ""}" onclick="selectTimeSlot('${t}')">${t}</div>`).join("");
  }
  window.selectTimeSlot = function(time) {
    selectedTime = time;
    renderTimeSlots();
  };
  window.nextMonth = function() {
    bookingMonth++;
    if (bookingMonth > 11) {
      bookingMonth = 0;
      bookingYear++;
    }
    selectedDay = null;
    selectedTime = null;
    renderBookingCalendar();
  };
  window.prevMonth = function() {
    bookingMonth--;
    if (bookingMonth < 0) {
      bookingMonth = 11;
      bookingYear--;
    }
    selectedDay = null;
    selectedTime = null;
    renderBookingCalendar();
  };
  window.confirmBooking = function() {
    if (!selectedDay || !selectedTime) {
      alert("Please select a date and time slot.");
      return;
    }
    const name = document.getElementById("bookingName")?.value.trim();
    const email = document.getElementById("bookingEmail")?.value.trim();
    const phone = document.getElementById("bookingPhone")?.value.trim();
    const type = document.getElementById("bookingType")?.value || "Property Purchase";
    const notes = document.getElementById("bookingNotes")?.value.trim() || "";
    if (!name || !email) {
      alert("Please fill in your name and email in the details form.");
      return;
    }
    const dateStr = `${selectedDay}/${bookingMonth + 1}/${bookingYear}`;
    apiPost("booking", { name, email, phone, type, date: dateStr, time: selectedTime, notes }).then((result) => {
      if (result.success) {
        alert(result.message);
        selectedDay = null;
        selectedTime = null;
        renderBookingCalendar();
      } else {
        alert(result.error || "Booking failed. Please call us at +377 97 700 000.");
      }
    });
  };

  // src/state/user.js
  var DEFAULT_USER = {
    name: "Alexander Pierce",
    email: "alex@example.com",
    avatar: "AP",
    savedProperties: [1, 3, 5],
    recentViews: [2, 4, 8],
    consultations: [
      { property: "Skyline Penthouse", date: "May 15, 2026", status: "confirmed" },
      { property: "Villa Azure", date: "May 20, 2026", status: "pending" }
    ]
  };
  var userData = { ...DEFAULT_USER, savedProperties: [...DEFAULT_USER.savedProperties], recentViews: [...DEFAULT_USER.recentViews], consultations: [...DEFAULT_USER.consultations] };
  function getUserData() {
    return userData;
  }
  function removeSaved(id) {
    userData.savedProperties = userData.savedProperties.filter((p) => p !== id);
  }

  // src/pages/saved.js
  function renderSavedProperties() {
    const grid = document.getElementById("savedGrid");
    if (!grid) return;
    const saved = getProperties().filter((p) => getUserData().savedProperties.includes(p.id));
    if (saved.length === 0) {
      grid.innerHTML = `<div class="empty-state"><div class="empty-state-icon">\u{1F48E}</div><div class="empty-state-text">No saved properties yet. Start exploring!</div><button class="btn-primary" onclick="navigateTo('page-listings')">Browse Properties</button></div>`;
      return;
    }
    grid.innerHTML = "";
    saved.forEach((data) => {
      const card = document.createElement("div");
      card.className = "property-card";
      card.innerHTML = `
      <div class="property-card-image">
        ${createPropertyImageHTML(data)}
        <div class="property-card-price">${data.priceLabel}</div>
      </div>
      <div class="property-card-body">
        <h3 class="property-card-title">${data.title}</h3>
        <div class="property-card-location">\u{1F4CD} ${data.location}</div>
        <div class="property-card-details">
          <span class="property-card-detail">\u{1F6CF}\uFE0F ${data.beds}</span>
          <span class="property-card-detail">\u{1F6BF} ${data.baths}</span>
          <span class="property-card-detail">\u{1F4D0} ${data.sqft ? data.sqft.toLocaleString() : "N/A"}</span>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="property-card-btn" onclick="openPropertyDetail(${data.id})" style="flex:1;">View</button>
          <button class="property-card-btn" onclick="removeSavedProperty(${data.id})" style="flex:0;padding:12px;border-color:var(--accent-purple);color:var(--accent-purple);">\u{1F5D1}\uFE0F</button>
        </div>
      </div>`;
      grid.appendChild(card);
    });
  }
  window.removeSavedProperty = function(id) {
    removeSaved(id);
    renderSavedProperties();
  };

  // src/pages/dashboard.js
  function renderDashboard() {
    const cardsContainer = document.getElementById("dashboardCards");
    const tableBody = document.getElementById("dashboardTableBody");
    const userName = document.getElementById("dashboardUserName");
    const user = getCurrentUser();
    const userData2 = getUserData();
    const enquiryData2 = getEnquiries();
    if (userName) userName.textContent = user ? user.name : userData2.name;
    if (cardsContainer) {
      cardsContainer.innerHTML = `
      <div class="dashboard-card" onclick="navigateTo('page-saved')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Saved Properties</span>
          <div class="dashboard-card-icon">\u{1F48E}</div>
        </div>
        <div class="dashboard-card-value">${userData2.savedProperties.length}</div>
        <div class="dashboard-card-change up">\u2191 Click to view</div>
      </div>
      <div class="dashboard-card" onclick="navigateTo('page-booking')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Viewings</span>
          <div class="dashboard-card-icon">\u{1F441}\uFE0F</div>
        </div>
        <div class="dashboard-card-value">${userData2.consultations.length}</div>
        <div class="dashboard-card-change up">\u2191 Book a viewing</div>
      </div>
      <div class="dashboard-card" onclick="navigateTo('page-listings')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Properties Viewed</span>
          <div class="dashboard-card-icon">\u{1F4CA}</div>
        </div>
        <div class="dashboard-card-value">${userData2.recentViews.length}</div>
        <div class="dashboard-card-change up">\u2191 Browse all</div>
      </div>
      <div class="dashboard-card" onclick="document.querySelector('.dashboard-table-wrap')?.scrollIntoView({behavior:'smooth'})">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Enquiries</span>
          <div class="dashboard-card-icon">\u{1F4E9}</div>
        </div>
        <div class="dashboard-card-value">${enquiryData2.length}</div>
        <div class="dashboard-card-change up">\u2191 Active enquiries</div>
      </div>`;
    }
    if (tableBody) {
      const items = [
        ...userData2.consultations.map((c) => ({ type: "booking", title: c.property, date: c.date, status: c.status })),
        ...enquiryData2.map((e) => ({ type: "enquiry", title: e.property, date: e.date, status: "new", name: e.name, email: e.email, msg: e.msg }))
      ];
      items.sort((a, b) => new Date(b.date) - new Date(a.date));
      tableBody.innerHTML = items.map((item) => {
        const actionBtn = item.type === "enquiry" ? `<button class="quick-action-btn" style="padding:6px 14px;font-size:11px;" onclick="viewEnquiryDetail('${item.name}', '${item.email}', '${item.title}', '${item.date}', '${(item.msg || "").replace(/'/g, "\\'")}')">Reply</button>` : `<button class="quick-action-btn" style="padding:6px 14px;font-size:11px;" onclick="navigateTo('page-booking')">View</button>`;
        return `
      <tr>
        <td>${item.type === "enquiry" ? "\u{1F4E9} " + item.title : "\u{1F4C5} " + item.title}${item.name ? ' <span style="color:var(--text-dim);font-size:11px;">(' + item.name + ")</span>" : ""}</td>
        <td>${item.date}</td>
        <td><span class="dashboard-status ${item.status}">${item.status}</span></td>
        <td>${actionBtn}</td>
      </tr>`;
      }).join("");
    }
  }
  window.viewEnquiryDetail = function(name, email, property, date, msg) {
    document.getElementById("enquiryBody").innerHTML = `
    <div style="display:grid;gap:16px;">
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Name</label><div style="color:var(--text-primary);font-size:15px;font-weight:600;margin-top:4px;">${name}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Email</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${email}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Property</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${property}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Date</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${date}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Message</label><div style="color:var(--text-secondary);font-size:14px;margin-top:4px;line-height:1.6;background:rgba(18,18,30,0.4);border-radius:8px;padding:12px;">${msg}</div></div>
    </div>`;
    document.getElementById("enquiryOverlay").classList.add("active");
  };

  // src/services/sheets.js
  var pollTimer = null;
  var pollCount = 0;
  var lastSyncTime = 0;
  var syncListeners = [];
  var isSyncing = false;
  function onSync(callback) {
    syncListeners.push(callback);
    return () => {
      syncListeners = syncListeners.filter((l) => l !== callback);
    };
  }
  function notifyListeners(status) {
    syncListeners.forEach((l) => l(status));
  }
  async function fetchProperties(force) {
    if (isSyncing && !force) return null;
    isSyncing = true;
    notifyListeners({ type: "syncing", timestamp: Date.now() });
    try {
      const data = await apiGet("properties", { cacheKey: force ? null : "properties" });
      if (data.properties && data.properties.length > 0) {
        const normalized = normalizeProperties(data.properties);
        setRemoteProperties(normalized);
        lastSyncTime = Date.now();
        notifyListeners({ type: "success", timestamp: lastSyncTime, count: data.properties.length });
        return data.properties;
      }
      notifyListeners({ type: "empty", timestamp: Date.now() });
      return null;
    } catch (err) {
      notifyListeners({ type: "error", timestamp: Date.now(), error: err.message });
      return null;
    } finally {
      isSyncing = false;
    }
  }
  function startPolling(interval) {
    stopPolling();
    const ms = interval || CONFIG.POLL_INTERVAL;
    pollTimer = setInterval(async () => {
      pollCount++;
      await fetchProperties();
    }, ms);
    notifyListeners({ type: "polling_started", interval: ms });
  }
  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
      notifyListeners({ type: "polling_stopped" });
    }
  }
  async function syncNow() {
    return fetchProperties(true);
  }

  // src/services/propertyService.js
  function normalizeProperty(raw) {
    if (!raw) return null;
    return {
      id: parseInt(raw.id) || 0,
      title: String(raw.title || "").trim(),
      location: String(raw.location || "").trim(),
      price: parseFloat(raw.price) || 0,
      priceLabel: String(raw.priceLabel || raw.pricelabel || ""),
      beds: parseInt(raw.beds) || 0,
      baths: parseInt(raw.baths) || 0,
      sqft: parseInt(raw.sqft) || 0,
      type: String(raw.type || "sale").trim(),
      category: String(raw.category || "luxury").trim(),
      tag: String(raw.tag || "").trim(),
      description: String(raw.description || "").trim(),
      features: Array.isArray(raw.features) ? raw.features.map((f) => String(f).trim()).filter(Boolean) : typeof raw.features === "string" ? raw.features.split(",").map((f) => f.trim()).filter(Boolean) : [],
      year: parseInt(raw.year) || (/* @__PURE__ */ new Date()).getFullYear(),
      agent: parseInt(raw.agent) || 1,
      color: String(raw.color || "linear-gradient(135deg, #1a1a2e, #16213e)"),
      image: raw.image || null,
      imageUrl: getImageUrl(raw.image),
      created: raw.created || (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  function normalizeProperties(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.map(normalizeProperty).filter(Boolean);
  }
  async function addPropertySync(propData) {
    const normalized = normalizeProperty(propData);
    if (!normalized) throw new Error("Invalid property data");
    addProperty(normalized);
    try {
      const result = await apiPost("properties", {
        action: "add",
        id: normalized.id,
        title: normalized.title,
        location: normalized.location,
        price: normalized.price,
        priceLabel: normalized.priceLabel,
        beds: normalized.beds,
        baths: normalized.baths,
        sqft: normalized.sqft,
        type: normalized.type,
        category: normalized.category,
        tag: normalized.tag,
        features: normalized.features.join(", "),
        year: normalized.year,
        image: normalized.image || ""
      });
      if (result && result.success) syncNow();
    } catch (e) {
      console.warn("Property saved locally, server sync pending.");
    }
    return normalized;
  }
  async function updatePropertySync(id, updates) {
    const props = getProperties();
    const existing = props.find((p) => p.id === id);
    const merged = { ...existing, ...updates };
    updateProperty(id, updates);
    try {
      const result = await apiPost("properties", {
        action: "edit",
        id: merged.id,
        title: merged.title || "",
        location: merged.location || "",
        price: merged.price || 0,
        priceLabel: merged.priceLabel || "",
        beds: merged.beds || 0,
        baths: merged.baths || 0,
        sqft: merged.sqft || 0,
        type: merged.type || "sale",
        category: merged.category || "luxury",
        tag: merged.tag || "",
        features: (merged.features || []).join(", "),
        year: merged.year || 2026,
        image: merged.image || ""
      });
      if (result && result.success) syncNow();
    } catch (e) {
      console.warn("Property updated locally, server sync pending.");
    }
  }
  async function deletePropertySync(id) {
    removeProperty(id);
    try {
      const result = await apiPost("properties", { action: "delete", id });
      if (result && result.success) syncNow();
    } catch (e) {
      console.warn("Property deleted locally, server sync pending.");
    }
  }

  // src/utils/dom.js
  var toastTimer = null;
  function showToast(message, type) {
    const existing = document.getElementById("luxoriaToast");
    if (existing) existing.remove();
    const toast = document.createElement("div");
    toast.id = "luxoriaToast";
    const colors = {
      success: "rgba(16,185,129,0.95)",
      error: "rgba(239,68,68,0.95)",
      warning: "rgba(245,158,11,0.95)",
      info: "rgba(59,130,246,0.95)"
    };
    const icons = { success: "\u2713", error: "\u2715", warning: "\u26A0", info: "\u2139" };
    toast.style.cssText = `position:fixed;bottom:80px;right:20px;z-index:99999;background:${colors[type] || colors.info};color:#fff;padding:14px 24px;border-radius:12px;font-family:'Inter',sans-serif;font-size:14px;font-weight:500;box-shadow:0 8px 32px rgba(0,0,0,0.4);display:flex;align-items:center;gap:10px;transform:translateY(20px);opacity:0;transition:all 0.3s cubic-bezier(0.4,0,0.2,1);backdrop-filter:blur(8px);max-width:400px;`;
    toast.innerHTML = `<span style="font-size:16px;font-weight:700;">${icons[type] || "\u2139"}</span><span>${message}</span>`;
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.transform = "translateY(0)";
      toast.style.opacity = "1";
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.style.transform = "translateY(20px)";
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 4e3);
  }

  // src/pages/admin.js
  function renderAdminDashboard() {
    const statsContainer = document.getElementById("adminStats");
    const tableBody = document.getElementById("adminTableBody");
    const user = getCurrentUser();
    if (!user || user.role !== "admin") {
      if (window.navigateTo) window.navigateTo("page-dashboard");
      return;
    }
    const props = getProperties();
    if (statsContainer) {
      statsContainer.innerHTML = `
      <div class="dashboard-card" onclick="showAdminReports()">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Total Properties</span>
          <div class="dashboard-card-icon">\u{1F3DB}\uFE0F</div>
        </div>
        <div class="dashboard-card-value">${props.length}</div>
        <div class="dashboard-card-change up">\u2191 Click for reports</div>
      </div>
      <div class="dashboard-card" onclick="navigateTo('page-listings')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Active Listings</span>
          <div class="dashboard-card-icon">\u{1F4CB}</div>
        </div>
        <div class="dashboard-card-value">${props.filter((p) => p.tag === "featured").length}</div>
        <div class="dashboard-card-change up">\u2191 Browse listing</div>
      </div>
      <div class="dashboard-card" onclick="showAdminReports()">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Total Value</span>
          <div class="dashboard-card-icon">\u{1F4B0}</div>
        </div>
        <div class="dashboard-card-value">$184M+</div>
        <div class="dashboard-card-change up">\u2191 Portfolio growing</div>
      </div>
      <div class="dashboard-card" onclick="navigateTo('page-agents')">
        <div class="dashboard-card-header">
          <span class="dashboard-card-label">Active Agents</span>
          <div class="dashboard-card-icon">\u{1F465}</div>
        </div>
        <div class="dashboard-card-value">${agentsData.length}</div>
        <div class="dashboard-card-change up">\u2191 View agents</div>
      </div>`;
    }
    if (tableBody) {
      tableBody.innerHTML = props.map((p) => {
        const imgUrl = getImageUrl(p.image);
        const hasImg = imgUrl !== null && imgUrl !== "";
        return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            ${hasImg ? `<img src="${imgUrl}" alt="${p.title}" style="width:40px;height:30px;border-radius:4px;object-fit:cover;" onerror="this.style.display='none'">` : `<div style="width:40px;height:30px;background:${p.color || "#1a1a2e"};border-radius:4px;display:flex;align-items:center;justify-content:center;"><span style="font-size:14px;opacity:0.3;">\u{1F3DB}\uFE0F</span></div>`}
            <span style="font-weight:600;">${p.title}</span>
          </div>
        </td>
        <td>${p.priceLabel}</td>
        <td>${p.location ? p.location.split(",")[0] : ""}</td>
        <td>${p.type}</td>
        <td><span class="dashboard-status ${p.tag === "featured" ? "active" : "pending"}">${p.tag || "standard"}</span></td>
        <td>
          <div style="display:flex;gap:4px;">
            <button class="quick-action-btn" style="padding:4px 8px;font-size:10px;" onclick="adminEditProperty(${p.id})">\u270F\uFE0F</button>
            <button class="quick-action-btn" style="padding:4px 8px;font-size:10px;border-color:rgba(16,185,129,0.3);color:#10b981;" onclick="adminToggleFeatured(${p.id})">\u2B50</button>
            <button class="quick-action-btn" style="padding:4px 8px;font-size:10px;border-color:rgba(239,68,68,0.3);color:#ef4444;" onclick="adminDeleteProperty(${p.id})">\u{1F5D1}\uFE0F</button>
          </div>
        </td>
      </tr>`;
      }).join("");
    }
  }
  function openAddPropertyModal() {
    document.getElementById("addPropertyOverlay").classList.add("active");
  }
  function closeAddPropertyModal() {
    document.getElementById("addPropertyOverlay").classList.remove("active");
    document.getElementById("addPropertyForm").reset();
    document.getElementById("addPropertyForm").onsubmit = addNewProperty;
    const headerTitle = document.querySelector("#addPropertyOverlay .modal-title");
    if (headerTitle) headerTitle.textContent = "Add Property";
  }
  async function addNewProperty(e) {
    e.preventDefault();
    const newProp = {
      title: document.getElementById("propTitle").value,
      location: document.getElementById("propLocation").value,
      priceLabel: document.getElementById("propPrice").value,
      type: document.getElementById("propType").value,
      beds: parseInt(document.getElementById("propBeds").value) || 4,
      baths: parseInt(document.getElementById("propBaths")?.value) || 4,
      sqft: parseInt(document.getElementById("propSqft")?.value) || 3e3,
      image: document.getElementById("propImage").value || "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?w=800",
      tag: document.getElementById("propTag")?.value || "new",
      category: document.getElementById("propCategory")?.value || "luxury",
      color: "linear-gradient(135deg, #1a1a2e, #16213e)",
      description: document.getElementById("propDesc").value || "A stunning luxury property curated exclusively by Luxoria Estates.",
      features: (document.getElementById("propFeatures")?.value || "").split(",").map((f) => f.trim()).filter(Boolean),
      year: 2026,
      agent: 1
    };
    try {
      await addPropertySync(newProp);
      closeAddPropertyModal();
      showToast("Property added successfully! Syncing to server...", "success");
    } catch (err) {
      showToast("Property saved locally but server sync pending.", "warning");
      closeAddPropertyModal();
    }
    if (document.getElementById("page-admin").classList.contains("active")) renderAdminDashboard();
  }
  function showAdminReports() {
    const body = document.getElementById("reportsBody");
    const props = getProperties();
    const featured = props.filter((p) => p.tag === "featured").length;
    const types = {};
    const enquiryData2 = getEnquiries();
    props.forEach((p) => {
      types[p.type] = (types[p.type] || 0) + 1;
    });
    body.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px;">
      <div style="background:rgba(18,18,30,0.6);border:1px solid var(--metal-dark);border-radius:12px;padding:20px;text-align:center;">
        <div style="font-size:28px;font-weight:700;color:var(--accent-gold);font-family:'Playfair Display',serif;">${props.length}</div>
        <div style="color:var(--text-secondary);font-size:12px;margin-top:4px;">Total Properties</div>
      </div>
      <div style="background:rgba(18,18,30,0.6);border:1px solid var(--metal-dark);border-radius:12px;padding:20px;text-align:center;">
        <div style="font-size:28px;font-weight:700;color:var(--accent-gold);font-family:'Playfair Display',serif;">${featured}</div>
        <div style="color:var(--text-secondary);font-size:12px;margin-top:4px;">Featured Listings</div>
      </div>
      <div style="background:rgba(18,18,30,0.6);border:1px solid var(--metal-dark);border-radius:12px;padding:20px;text-align:center;">
        <div style="font-size:28px;font-weight:700;color:var(--accent-gold);font-family:'Playfair Display',serif;">${Object.keys(types).length}</div>
        <div style="color:var(--text-secondary);font-size:12px;margin-top:4px;">Property Types</div>
      </div>
      <div style="background:rgba(18,18,30,0.6);border:1px solid var(--metal-dark);border-radius:12px;padding:20px;text-align:center;">
        <div style="font-size:28px;font-weight:700;color:var(--accent-gold);font-family:'Playfair Display',serif;">${enquiryData2.length}</div>
        <div style="color:var(--text-secondary);font-size:12px;margin-top:4px;">Active Enquiries</div>
      </div>
    </div>
    <h4 style="font-family:'Playfair Display',serif;font-size:16px;margin:0 0 12px;color:var(--text-primary);">Property Type Breakdown</h4>
    <div style="margin-bottom:24px;">
      ${Object.entries(types).map(([t, c]) => `
        <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.04);font-size:13px;">
          <span style="color:var(--text-secondary);">${t}</span>
          <span style="color:var(--text-primary);font-weight:600;">${c}</span>
        </div>`).join("")}
    </div>
    <h4 style="font-family:'Playfair Display',serif;font-size:16px;margin:0 0 12px;color:var(--text-primary);">Recent Enquiries</h4>
    ${enquiryData2.map((e, i) => `
      <div style="background:rgba(18,18,30,0.4);border:1px solid var(--metal-dark);border-radius:10px;padding:14px 18px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-weight:600;font-size:13px;color:var(--text-primary);">${e.name} \u2014 ${e.property}</div>
          <div style="font-size:12px;color:var(--text-dim);">${e.date}</div>
        </div>
        <button class="quick-action-btn" style="padding:5px 12px;font-size:11px;" onclick="viewAdminEnquiry(${i})">View</button>
      </div>`).join("")}`;
    document.getElementById("reportsOverlay").classList.add("active");
  }
  function closeReportsModal() {
    document.getElementById("reportsOverlay").classList.remove("active");
  }
  function closeEnquiryModal() {
    document.getElementById("enquiryOverlay").classList.remove("active");
  }
  window.viewAdminEnquiry = function(idx) {
    const e = getEnquiryByIdx(idx);
    if (!e) return;
    document.getElementById("enquiryBody").innerHTML = `
    <div style="display:grid;gap:16px;">
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Name</label><div style="color:var(--text-primary);font-size:15px;font-weight:600;margin-top:4px;">${e.name}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Email</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${e.email}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Property</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${e.property}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Date</label><div style="color:var(--text-primary);font-size:14px;margin-top:4px;">${e.date}</div></div>
      <div><label style="color:var(--text-dim);font-size:11px;text-transform:uppercase;letter-spacing:1px;">Message</label><div style="color:var(--text-secondary);font-size:14px;margin-top:4px;line-height:1.6;background:rgba(18,18,30,0.4);border-radius:8px;padding:12px;">${e.msg}</div></div>
    </div>`;
    document.getElementById("enquiryOverlay").classList.add("active");
  };
  window.adminEditProperty = function(id) {
    const props = getProperties();
    const p = props.find((prop) => prop.id === id);
    if (!p) {
      showToast("Property not found", "error");
      return;
    }
    document.getElementById("propTitle").value = p.title || "";
    document.getElementById("propLocation").value = p.location || "";
    document.getElementById("propPrice").value = p.priceLabel || "";
    document.getElementById("propType").value = p.type || "Penthouse";
    document.getElementById("propBeds").value = p.beds || 4;
    const bathInput = document.getElementById("propBaths");
    if (bathInput) bathInput.value = p.baths || 4;
    const sqftInput = document.getElementById("propSqft");
    if (sqftInput) sqftInput.value = p.sqft || 3e3;
    document.getElementById("propImage").value = p.image || "";
    document.getElementById("propDesc").value = p.description || "";
    const featuresInput = document.getElementById("propFeatures");
    if (featuresInput) featuresInput.value = (p.features || []).join(", ");
    const tagInput = document.getElementById("propTag");
    if (tagInput) tagInput.value = p.tag || "new";
    const categoryInput = document.getElementById("propCategory");
    if (categoryInput) categoryInput.value = p.category || "luxury";
    const form = document.getElementById("addPropertyForm");
    const originalSubmit = form.onsubmit;
    form.onsubmit = async function(e) {
      e.preventDefault();
      const updates = {
        title: document.getElementById("propTitle").value,
        location: document.getElementById("propLocation").value,
        priceLabel: document.getElementById("propPrice").value,
        type: document.getElementById("propType").value,
        beds: parseInt(document.getElementById("propBeds").value) || 4,
        baths: parseInt(document.getElementById("propBaths")?.value) || 4,
        sqft: parseInt(document.getElementById("propSqft")?.value) || 3e3,
        image: document.getElementById("propImage").value,
        description: document.getElementById("propDesc").value,
        features: (document.getElementById("propFeatures")?.value || "").split(",").map((f) => f.trim()).filter(Boolean),
        tag: document.getElementById("propTag")?.value || "standard",
        category: document.getElementById("propCategory")?.value || "luxury"
      };
      try {
        await updatePropertySync(id, updates);
        closeAddPropertyModal();
        showToast("Property updated successfully!", "success");
      } catch (err) {
        showToast("Property updated locally but server sync pending.", "warning");
        closeAddPropertyModal();
      }
      if (document.getElementById("page-admin").classList.contains("active")) renderAdminDashboard();
      form.onsubmit = originalSubmit;
    };
    document.getElementById("addPropertyOverlay").classList.add("active");
    const headerTitle = document.querySelector("#addPropertyOverlay .modal-title");
    if (headerTitle) headerTitle.textContent = "Edit Property";
  };
  window.adminDeleteProperty = async function(id) {
    if (!confirm("Are you sure you want to delete this property?")) return;
    try {
      await deletePropertySync(id);
      renderAdminDashboard();
      showToast("Property deleted successfully!", "success");
    } catch (err) {
      renderAdminDashboard();
      showToast("Property deleted locally but server sync pending.", "warning");
    }
  };
  window.adminToggleFeatured = async function(id) {
    const props = getProperties();
    const p = props.find((prop) => prop.id === id);
    if (!p) return;
    const newTag = p.tag === "featured" ? "standard" : "featured";
    try {
      await updatePropertySync(id, { tag: newTag });
      showToast(`Property ${newTag === "featured" ? "featured" : "unfeatured"}`, "success");
    } catch (err) {
      showToast("Toggle saved locally. Server sync pending.", "warning");
    }
    renderAdminDashboard();
  };

  // src/services/auth.js
  async function loginUser(username, password) {
    const result = await apiPost("auth", { username, password });
    if (result.success) {
      setSession(result.user, result.token);
      return result.user;
    }
    throw new Error(result.error || "Login failed");
  }
  function logoutUser() {
    clearSession();
    updateLoginUI();
    if (window.navigateTo) window.navigateTo("page-home");
  }
  var _onAuthChange = null;
  function updateLoginUI() {
    if (_onAuthChange) _onAuthChange();
  }

  // src/pages/login.js
  function initLogin() {
    const loginBtn = document.getElementById("loginBtn");
    const passwordInput = document.getElementById("loginPassword");
    if (loginBtn) loginBtn.onclick = handleLogin;
    if (passwordInput) passwordInput.onkeydown = (e) => {
      if (e.key === "Enter") handleLogin();
    };
  }
  window.handleLogin = handleLogin;
  async function handleLogin() {
    const username = document.getElementById("loginUsername")?.value.trim();
    const password = document.getElementById("loginPassword")?.value.trim();
    const errorEl = document.getElementById("loginError");
    const btn = document.getElementById("loginBtn");
    if (!username || !password) {
      if (errorEl) {
        errorEl.textContent = "Please enter both username and password.";
        errorEl.style.display = "block";
      }
      return;
    }
    if (errorEl) errorEl.style.display = "none";
    if (btn) {
      btn.textContent = "Signing in...";
      btn.disabled = true;
    }
    try {
      await loginUser(username, password);
      updateNavForAuth();
      const intent = getRedirectIntent();
      if (window.navigateTo) window.navigateTo(intent || "page-dashboard");
    } catch (err) {
      if (errorEl) {
        errorEl.textContent = err.message || "Invalid credentials.";
        errorEl.style.display = "block";
      }
    }
    if (btn) {
      btn.textContent = "Sign In";
      btn.disabled = false;
    }
    const pwEl = document.getElementById("loginPassword");
    if (pwEl) pwEl.value = "";
  }

  // src/pages/about.js
  function renderAbout() {
    initStatsCounter();
  }

  // src/services/loader.js
  async function loadRemoteProperties() {
    try {
      const data = await apiGet("properties");
      if (data.properties && data.properties.length > 0) {
        const normalized = normalizeProperties(data.properties);
        setRemoteProperties(normalized);
        return normalized;
      }
    } catch (e) {
    }
    return null;
  }
  function startPolling2(interval) {
    startPolling(interval || CONFIG.POLL_INTERVAL);
  }

  // src/components/sync-indicator.js
  var indicatorEl = null;
  function createSyncIndicator() {
    if (indicatorEl) return indicatorEl;
    indicatorEl = document.createElement("div");
    indicatorEl.id = "syncIndicator";
    indicatorEl.className = "sync-indicator";
    indicatorEl.innerHTML = '<span class="sync-dot idle" id="syncDot"></span><span id="syncText">Synced</span>';
    document.body.appendChild(indicatorEl);
    onSync(updateIndicator);
    return indicatorEl;
  }
  function updateIndicator(status) {
    if (!indicatorEl) return;
    const dot = indicatorEl.querySelector("#syncDot");
    const text = indicatorEl.querySelector("#syncText");
    indicatorEl.classList.add("visible");
    switch (status.type) {
      case "syncing":
        dot.className = "sync-dot syncing";
        text.textContent = "Syncing...";
        break;
      case "success":
        dot.className = "sync-dot success";
        text.textContent = status.count ? `${status.count} properties live` : "Synced";
        setTimeout(() => {
          if (indicatorEl) indicatorEl.classList.remove("visible");
        }, 3e3);
        break;
      case "error":
        dot.className = "sync-dot error";
        text.textContent = "Sync error \u2014 retrying...";
        break;
      case "polling_started":
        dot.className = "sync-dot success";
        text.textContent = `Auto-refresh ${Math.round(status.interval / 1e3)}s`;
        break;
      case "polling_stopped":
        dot.className = "sync-dot idle";
        text.textContent = "Live sync paused";
        break;
      default:
        dot.className = "sync-dot idle";
        text.textContent = "Idle";
    }
  }

  // src/pages/home.js
  function initHome() {
    animateHeroStats();
    renderAIRecommendations();
  }
  function renderAIRecommendations() {
    const grid = document.getElementById("aiRecommendations");
    if (!grid) return;
    const props = getProperties();
    const picks = props.filter((p) => p.tag === "featured" || p.tag === "new").slice(0, 3);
    if (picks.length === 0) return;
    grid.innerHTML = "";
    picks.forEach((data) => {
      const match = Math.floor(85 + Math.random() * 15);
      const card = document.createElement("div");
      card.className = "property-card";
      card.onclick = () => openPropertyDetail(data.id);
      card.innerHTML = `
      <div class="property-card-image">
        ${createPropertyImageHTML(data)}
        <div class="property-card-tags"><span class="property-tag featured">AI Match</span><span class="property-tag sale">${match}% Match</span></div>
        <div class="property-card-price">${data.priceLabel}</div>
      </div>
      <div class="property-card-body">
        <h3 class="property-card-title">${data.title}</h3>
        <div class="property-card-location">\u{1F4CD} ${data.location}</div>
        <div class="property-card-details">
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg> ${data.beds}</span>
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><path d="M4 12h16M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M4 12l1.5-3M20 12l-1.5-3M9 21v-4a2 2 0 012-2h2a2 2 0 012 2v4"/></svg> ${data.baths}</span>
          <span class="property-card-detail"><svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg> ${data.sqft ? data.sqft.toLocaleString() : ""}</span>
        </div>
      </div>`;
      grid.appendChild(card);
    });
  }

  // src/app.js
  var PAGE_RENDER_MAP = {
    "page-listings": renderListings,
    "page-saved": renderSavedProperties,
    "page-dashboard": renderDashboard,
    "page-admin": renderAdminDashboard,
    "page-blog": renderBlog,
    "page-agents": renderAgents,
    "page-services": renderServices,
    "page-projects": renderProjects,
    "page-booking": renderBookingCalendar,
    "page-contact": initContactForm,
    "page-about": renderAbout,
    "page-login": initLogin,
    "page-home": initHome
  };
  function navigateTo(pageId, skipAuthCheck) {
    if (!skipAuthCheck) {
      if (!requireAuth(pageId)) {
        const authed = !!getCurrentUser();
        if (authed) {
          navigateTo("page-dashboard", true);
        } else {
          setRedirectIntent(pageId);
          navigateTo("page-login", true);
        }
        return;
      }
    }
    const pages = document.querySelectorAll(".page");
    pages.forEach((p) => p.classList.remove("active"));
    const target = document.getElementById(pageId);
    if (target) {
      target.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.dataset.page === pageId) link.classList.add("active");
    });
    const mobileMenu = document.getElementById("navMenu");
    const menuToggle = document.getElementById("menuToggle");
    if (mobileMenu) mobileMenu.classList.remove("active");
    if (menuToggle) menuToggle.classList.remove("active");
    window.location.hash = pageId;
    const renderFn = PAGE_RENDER_MAP[pageId];
    if (renderFn) renderFn();
    setRedirectIntent(null);
  }
  function handleRoute() {
    updateNavForAuth();
    const hash = window.location.hash.replace("#", "");
    if (hash && document.getElementById(hash)) navigateTo(hash);
    else navigateTo("page-home");
  }
  function safeInit(fn, name) {
    try {
      fn();
    } catch (e) {
      console.warn("Init error [" + name + "]:", e);
    }
  }
  document.addEventListener("DOMContentLoaded", () => {
    safeInit(initLoader, "loader");
    safeInit(initHeroParticles, "heroParticles");
    safeInit(initFeaturedCarousel, "featuredCarousel");
    safeInit(initHeaderScroll, "headerScroll");
    safeInit(initMobileMenu, "mobileMenu");
    safeInit(initContactForm, "contactForm");
    safeInit(initNewsletter, "newsletter");
    safeInit(handleRoute, "handleRoute");
    safeInit(() => window.addEventListener("hashchange", handleRoute), "hashchange");
    safeInit(initHome, "home");
    safeInit(createSyncIndicator, "syncIndicator");
    safeInit(() => startPolling2(3e4), "polling");
    safeInit(() => setTimeout(initRevealObserver, 1e3), "revealObserver");
    loadRemoteProperties().then((remote) => {
      if (remote) {
        window.__useRemote = true;
        safeInit(() => {
          if (document.getElementById("page-home")?.classList.contains("active")) initHome();
        }, "remoteHome");
        safeInit(() => {
          if (document.getElementById("page-listings")?.classList.contains("active")) renderListings();
        }, "remoteListings");
        safeInit(() => {
          if (document.getElementById("page-admin")?.classList.contains("active")) renderAdminDashboard();
        }, "remoteAdmin");
        safeInit(() => {
          if (document.getElementById("page-saved")?.classList.contains("active")) renderSavedProperties();
        }, "remoteSaved");
        safeInit(initFeaturedCarousel, "remoteCarousel");
      }
    });
  });
  var resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateCarouselOnResize, 250);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["propertyOverlay", "addPropertyOverlay", "reportsOverlay", "enquiryOverlay"].forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.classList.contains("active")) el.classList.remove("active");
      });
    }
    if (e.key === "ArrowLeft") prevFeatured();
    if (e.key === "ArrowRight") nextFeatured();
  });
  window.navigateTo = navigateTo;
  window.prevFeatured = prevFeatured;
  window.nextFeatured = nextFeatured;
  window.renderListings = renderListings;
  window.loadMoreListings = loadMoreListings;
  window.openPropertyDetail = openPropertyDetail;
  window.closePropertyDetail = closePropertyDetail;
  window.sendPropertyInquiry = sendPropertyInquiry;
  window.openAddPropertyModal = openAddPropertyModal;
  window.closeAddPropertyModal = closeAddPropertyModal;
  window.addNewProperty = addNewProperty;
  window.showAdminReports = showAdminReports;
  window.closeReportsModal = closeReportsModal;
  window.closeEnquiryModal = closeEnquiryModal;
  window.getProperties = getProperties;
  window.getPropertyById = getPropertyById;
  window.logoutUser = () => logoutUser();
  console.log("%c Luxoria Estates ", 'background: linear-gradient(135deg, #7c3aed, #d4af37); color: #fff; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 4px; font-family: "Playfair Display", serif;');
  console.log("%c Premium Luxury Real Estate Platform ", 'color: #d4af37; font-size: 12px; font-family: "Inter", sans-serif;');
})();

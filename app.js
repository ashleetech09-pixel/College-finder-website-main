// Semantic filtering constants
const SIZE_CLUES = {
  Small: ["small", "tiny", "under 5000", "under 5k", "less than 5000", "less than 5k"],
  Medium: ["medium", "moderate", "5000-15000", "5k-15k", "mid-size", "midsize"],
  Large: ["large", "big", "huge", "over 15000", "over 15k", "greater than 15000", "greater than 15k"]
};

const REGION_CLUES = {
  Northeast: ["northeast", "east coast", "ne"],
  Midwest: ["midwest", "mw"],
  South: ["south", "southern"],
  West: ["west", "west coast", "pacific"]
};

const CLIMATE_CLUES = {
  "Cold & Four-Season": ["cold", "snow", "four seasons", "winter", "chilly"],
  "Warm & Sunny": ["warm", "sunny", "hot", "tropical", "mild", "beach"]
};

const RIGOR_CLUES = {
  "Very High": ["very rigorous", "challenging", "intense", "very high", "ivy league level"],
  High: ["rigorous", "hard", "high rigor"],
  Moderate: ["moderate", "balanced", "medium rigor"]
};

const CAMPUS_LIFE_CLUES = {
  Vibrant: ["vibrant", "active", "party", "social", "spirited", "greeklife"],
  Balanced: ["balanced", "studious but social", "moderate campus life"],
  Quiet: ["quiet", "focused", "academic priority", "studious"]
};

function parseCSV(text) { 
  const lines = text.split(/?
/).map(line => line.trim()).filter(line => line.length > 0);
  if (lines.length === 0) return [];
  
  // Clean potential BOM markers and whitespaces from headers
  const headers = lines[0].split(",").map(h => h.trim().replace(/^﻿/, ""));
  console.log("Parsed Headers:", headers);

  return lines.slice(1).map(line => {
    const values = [];
    let current = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }
    values.push(current.trim());
    const obj = {};
    headers.forEach((header, index) => {
      // Fallback in case of mismatched comma counts
      obj[header] = values[index] !== undefined ? values[index].replace(/^"|"$/g, '').trim() : "";
    });
    return obj; 
  });
}

function parseMaxTuitionFromQuery(query) {
  const patterns = [
    /under\s*\$?(\d+)\s*k/i,
    /below\s*\$?(\d+)\s*k/i,
    /<\s*\$?(\d+)\s*k/i,
    /under\s*\$?(\d+)/i,
    /below\s*\$?(\d+)/i,
    /<\s*\$?(\d+)/
  ];
  for (const pattern of patterns) {
    const match = query.match(pattern);
    if (match) {
      const value = parseInt(match[1]);
      return value < 1000 ? value * 1000 : value;
    }
  } 
  return null;
}

function extractQueryClues(query) {
  const clues = {};
  const checkClues = (clueMap, key) => {
    for (const [category, keywords] of Object.entries(clueMap)) {
      for (const keyword of keywords) {
        if (query.toLowerCase().includes(keyword)) {
          clues[key] = category;
          return;
        }
      }
    }
  };
  checkClues(SIZE_CLUES, 'size');
  checkClues(REGION_CLUES, 'region');
  checkClues(CLIMATE_CLUES, 'climate');
  checkClues(RIGOR_CLUES, 'rigor');
  checkClues(CAMPUS_LIFE_CLUES, 'campusLife');
  return clues;
}

let allColleges = [];

async function init() {
  const resultsContainer = document.getElementById('results');
  try {
    resultsContainer.innerHTML = '<p class="no-results">Loading CSV datasets...</p>';
    
    // Added cache-buster suffix to force browser cache bypass
    const cacheBuster = `?t=${Date.now()}`;
    const [collegesRes, majorsRes, climateRes] = await Promise.all([
      fetch('data/colleges.csv' + cacheBuster),
      fetch('data/majors.csv' + cacheBuster),
      fetch('data/region_climate.csv' + cacheBuster)
    ]);

    if (!collegesRes.ok || !majorsRes.ok || !climateRes.ok) {
      throw new Error(`Failed to fetch one or more CSVs. Statuses: Colleges=${collegesRes.status}, Majors=${majorsRes.status}, Climate=${climateRes.status}`);
    }

    const collegesText = await collegesRes.text();
    const majorsText = await majorsRes.text();
    const climateText = await climateRes.text();

    const colleges = parseCSV(collegesText);
    const majors = parseCSV(majorsText);
    const climates = parseCSV(climateText);

    console.log("Sample college:", colleges[0]);
    console.log("Sample major:", majors[0]);
    console.log("Sample climate:", climates[0]);

    const majorsMap = {};
    majors.forEach(m => {
      const id = m.college_id || m.id;
      if (id) {
        if (!majorsMap[id]) majorsMap[id] = [];
        if (m.major) {
          majorsMap[id].push(m.major);
        } else if (m.major_name) {
          majorsMap[id].push(m.major_name);
        }
      }
    });

    const climateMap = {};
    climates.forEach(c => {
      if (c.region) {
        climateMap[c.region] = c.climate_tag || c.climate_type || "Moderate";
      }
    });

    allColleges = colleges.map(col => {
      const region = col.region || "";
      const collegeId = col.college_id || col.id || "";
      
      // Translate columns if they differ in your CSV file
      const tuition = col.tuition_annual || col.tuition_out_state || "0";
      const rigor = col.course_rigor || col.academic_rigor || "N/A";
      
      return {
        ...col,
        name: col.name || col.college_name || "Unnamed College",
        location: col.city && col.state ? `${col.city}, ${col.state}` : (col.location || "Unknown"),
        region: region,
        size: col.size || "Unknown",
        ranking_tier: col.ranking_tier || "N/A",
        campus_life: col.campus_life || "N/A",
        academic_rigor: rigor,
        tuition_out_state: tuition,
        majors: majorsMap[collegeId] || [],
        climate: climateMap[region] || col.climate || "Moderate"
      };
    });

    populateDropdowns();
    renderColleges(allColleges);
    setupEventListeners();
  } catch (err) {
    console.error("Error initializing application: ", err);
    resultsContainer.innerHTML = `<p class="no-results" style="color: red;"><b>Error loading application:</b> ${err.message}<br>Please check browser console for details.</p>`;
  }
}

function populateDropdowns() {
  const regions = new Set();
  const climates = new Set();
  const majors = new Set();
  const sizes = new Set();
  const rankings = new Set();
  const campusLifes = new Set();
  const rigors = new Set();

  allColleges.forEach(c => {
    if (c.region) regions.add(c.region);
    if (c.climate) climates.add(c.climate);
    if (c.size) sizes.add(c.size);
    if (c.ranking_tier) rankings.add(c.ranking_tier);
    if (c.campus_life) campusLifes.add(c.campus_life);
    if (c.academic_rigor) rigors.add(c.academic_rigor);
    c.majors.forEach(m => majors.add(m));
  });

  populateSelect('region-filter', Array.from(regions).sort());
  populateSelect('climate-filter', Array.from(climates).sort());
  populateSelect('major-filter', Array.from(majors).sort());
  populateSelect('size-filter', Array.from(sizes).sort());
  populateSelect('ranking-filter', Array.from(rankings).sort());
  populateSelect('campus-life-filter', Array.from(campusLifes).sort());
  populateSelect('rigor-filter', Array.from(rigors).sort());
}

function populateSelect(id, items) {
  const select = document.getElementById(id);
  if (!select) return;
  
  // Clear any existing options except first "All ..."
  while (select.options.length > 1) {
    select.remove(1);
  }
  
  items.forEach(item => {
    if (!item) return;
    const option = document.createElement('option');
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  });
}

function setupEventListeners() {
  const filters = [
    'search-input', 'region-filter', 'climate-filter',
    'major-filter', 'size-filter', 'ranking-filter',
    'campus-life-filter', 'rigor-filter'
  ];
  filters.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', applyFilters);
    }
  });

  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const searchInput = document.getElementById('search-input');
      if (searchInput) searchInput.value = '';
      filters.slice(1).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      applyFilters();
    });
  }
}

function applyFilters() {
  const searchInput = document.getElementById('search-input');
  const queryText = searchInput ? searchInput.value.trim() : "";
  const maxTuitionLimit = parseMaxTuitionFromQuery(queryText);
  const queryClues = extractQueryClues(queryText);

  const selRegion = document.getElementById('region-filter').value;
  const selClimate = document.getElementById('climate-filter').value;
  const selMajor = document.getElementById('major-filter').value;
  const selSize = document.getElementById('size-filter').value;
  const selRanking = document.getElementById('ranking-filter').value;
  const selCampus = document.getElementById('campus-life-filter').value;
  const selRigor = document.getElementById('rigor-filter').value;

  const cleanQuery = queryText.toLowerCase()
    .replace(/under\s*\$?(\d+)\s*k?/i, '')
    .replace(/below\s*\$?(\d+)\s*k?/i, '')
    .replace(/<\s*\$?(\d+)\s*k?/i, '')
    .trim();

  const filtered = allColleges.filter(col => {
    if (selRegion && col.region !== selRegion) return false;
    if (selClimate && col.climate !== selClimate) return false;
    if (selSize && col.size !== selSize) return false;
    if (selRanking && col.ranking_tier !== selRanking) return false;
    if (selCampus && col.campus_life !== selCampus) return false;
    if (selRigor && col.academic_rigor !== selRigor) return false;
    if (selMajor && !col.majors.includes(selMajor)) return false;

    if (maxTuitionLimit !== null) {
      const colTuition = parseInt(col.tuition_out_state || "0");
      if (colTuition > maxTuitionLimit) return false;
    }

    const targetRegion = queryClues.region || null;
    if (targetRegion && col.region !== targetRegion) return false;

    const targetClimate = queryClues.climate || null;
    if (targetClimate && col.climate !== targetClimate) return false;

    const targetSize = queryClues.size || null;
    if (targetSize && col.size !== targetSize) return false;

    const targetRigor = queryClues.rigor || null;
    if (targetRigor && col.academic_rigor !== targetRigor) return false;

    const targetCampus = queryClues.campusLife || null;
    if (targetCampus && col.campus_life !== targetCampus) return false;

    if (cleanQuery) {
      const searchFields = [
        col.name,
        col.location,
        col.region,
        col.climate,
        col.size,
        col.ranking_tier,
        col.campus_life,
        col.academic_rigor
      ].join(" ").toLowerCase();

      const matchesFields = searchFields.includes(cleanQuery);
      const matchesMajors = col.majors.some(m => m.toLowerCase().includes(cleanQuery));
      if (!matchesFields && !matchesMajors) return false;
    }
    return true;
  });

  renderColleges(filtered);
}

function renderColleges(colleges) {
  const container = document.getElementById('results');
  if (!container) return;
  container.innerHTML = '';

  if (colleges.length === 0) {
    container.innerHTML = '<p class="no-results">No colleges match your filter selections.</p>';
    return;
  }

  colleges.forEach(col => {
    const card = document.createElement('div');
    card.className = 'college-card';
    const tuitionVal = parseInt(col.tuition_out_state);
    const displayTuition = isNaN(tuitionVal) ? "N/A" : `$` + tuitionVal.toLocaleString();
    
    card.innerHTML = `
      <h2>${col.name}</h2>
      <div class="location">${col.location}</div>
      <div class="tuition">Out-of-State Tuition: ${displayTuition}</div>

      <div class="details">
        <span><strong>Size:</strong> ${col.size}</span>
        <span><strong>Climate:</strong> ${col.climate}</span>
        <span><strong>Ranking:</strong> ${col.ranking_tier}</span>
        <span><strong>Campus Life:</strong> ${col.campus_life}</span>
        <span><strong>Rigor:</strong> ${col.academic_rigor}</span>
      </div>

      <div class="majors-tags">
        ${col.majors.map(m => `<span class="major-tag">${m}</span>`).join('')}
      </div>
    `;
    container.appendChild(card);
  });
}

window.addEventListener('DOMContentLoaded', init);

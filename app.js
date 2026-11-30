const DATA_PATHS = {
  colleges: "data/colleges.csv",
  majors: "data/majors.csv",
  climate: "data/region_climate.csv",
};

const SIZE_CLUES = {
  Small: ["small", "intimate", "tiny"],
  Medium: ["medium", "mid-size", "midsize", "moderate"],
  Large: ["large", "big", "huge", "massive"],
};

const REGION_CLUES = {
  Northeast: ["northeast", "new england", "east coast"],
  Southeast: ["southeast", "south", "southern"],
  Midwest: ["midwest", "great lakes"],
  Southwest: ["southwest", "southwestern"],
  West: ["west", "west coast", "pacific"],
};

const CLIMATE_CLUES = {
  "Warm & Humid": ["humid", "warm and humid", "tropical"],
  "Warm & Dry": ["warm and dry", "dry", "mild"],
  "Hot & Sunny": ["hot", "sunny", "warm"],
  "Cool & Rainy": ["rainy", "rain", "cool"],
  "Cold & Four-Season": ["cold", "snow", "four-season", "four season", "winter"],
};

const MAJOR_CLUES = {
  Engineering: ["engineering", "engineer"],
  "Computer Science": ["computer science", "cs", "software", "coding", "programming"],
  Robotics: ["robotics", "robot"],
  Physics: ["physics"],
  Business: ["business", "finance", "management"],
  Biology: ["biology", "bio", "pre-med", "premed"],
  Psychology: ["psychology", "psych"],
};

let allColleges = [];

const searchInput = document.getElementById("search-input");
const regionFilter = document.getElementById("region-filter");
const climateFilter = document.getElementById("climate-filter");
const majorFilter = document.getElementById("major-filter");
const sizeFilter = document.getElementById("size-filter");
const resultsContainer = document.getElementById("results");

function parseCSV(text) {
  const lines = text
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);
  if (lines.length < 2) return [];

  const headers = splitCSVLine(lines[0]).map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const values = splitCSVLine(line);
    const row = {};
    headers.forEach((header, index) => {
      row[header] = (values[index] ?? "").trim();
    });
    return row;
  });
}

function splitCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

function populateSelect(selectEl, values) {
  const currentValue = selectEl.value;
  const firstOption = selectEl.options[0];
  selectEl.innerHTML = "";
  selectEl.appendChild(firstOption);

  [...new Set(values.filter(Boolean))]
    .sort((a, b) => a.localeCompare(b))
    .forEach((val) => {
      const option = document.createElement("option");
      option.value = val;
      option.textContent = val;
      selectEl.appendChild(option);
    });

  if ([...selectEl.options].some((opt) => opt.value === currentValue)) {
    selectEl.value = currentValue;
  }
}

function extractQueryClues(queryText) {
  const q = queryText.toLowerCase();
  const detected = {
    size: null,
    region: null,
    climate: null,
    major: null,
  };

  for (const [label, clues] of Object.entries(SIZE_CLUES)) {
    if (clues.some((c) => q.includes(c))) {
      detected.size = label;
      break;
    }
  }

  for (const [label, clues] of Object.entries(REGION_CLUES)) {
    if (clues.some((c) => q.includes(c))) {
      detected.region = label;
      break;
    }
  }

  for (const [label, clues] of Object.entries(CLIMATE_CLUES)) {
    if (clues.some((c) => q.includes(c))) {
      detected.climate = label;
      break;
    }
  }

  for (const [label, clues] of Object.entries(MAJOR_CLUES)) {
    if (clues.some((c) => q.includes(c))) {
      detected.major = label;
      break;
    }
  }

  return detected;
}

function renderColleges(colleges) {
  resultsContainer.innerHTML = "";

  if (!colleges.length) {
    resultsContainer.innerHTML = `<p>No colleges matched those filters. Try clearing a filter or broadening your search.</p>`;
    return;
  }

  colleges.forEach((college) => {
    const card = document.createElement("article");
    card.className = "college-card";

    const locationText = [college.city, college.state, college.region]
      .filter(Boolean)
      .join(", ");

    const climateText = college.climate_tag
      ? `Climate: ${college.climate_tag}`
      : "";

    const sizeText = college.size ? `Size: ${college.size}` : "";
    const metaParts = [locationText, sizeText, climateText].filter(Boolean);

    const majorsHTML = college.majors.length
      ? college.majors
          .map((m) => `<span class="major-tag">${escapeHTML(m)}</span>`)
          .join("")
      : `<span class="major-tag">Majors listed in dataset</span>`;

    const safeUrl = college.url && /^https?:\/\//i.test(college.url) ? college.url : "";
    const linkHTML = safeUrl
      ? `<a href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer">Visit Website →</a>`
      : "";

    card.innerHTML = `
      <div>
        <h2>${escapeHTML(college.name || "Untitled College")}</h2>
        <p class="college-meta">${escapeHTML(metaParts.join(" • "))}</p>
      </div>
      <div class="college-majors">${majorsHTML}</div>
      ${linkHTML}
    `;

    resultsContainer.appendChild(card);
  });
}

function escapeHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function applyFilters() {
  const rawQuery = searchInput.value.trim();
  const qLower = rawQuery.toLowerCase();
  const clues = extractQueryClues(rawQuery);

  const selectedRegion = regionFilter.value || clues.region || "";
  const selectedClimate = climateFilter.value || clues.climate || "";
  const selectedMajor = majorFilter.value || clues.major || "";
  const selectedSize = sizeFilter.value || clues.size || "";

  const filtered = allColleges.filter((college) => {
    if (
      selectedRegion &&
      college.region.toLowerCase() !== selectedRegion.toLowerCase()
    ) {
      return false;
    }

    if (
      selectedClimate &&
      college.climate_tag.toLowerCase() !== selectedClimate.toLowerCase()
    ) {
      return false;
    }

    if (
      selectedSize &&
      college.size.toLowerCase() !== selectedSize.toLowerCase()
    ) {
      return false;
    }

    if (
      selectedMajor &&
      !college.majors.some(
        (m) => m.toLowerCase() === selectedMajor.toLowerCase()
      )
    ) {
      return false;
    }

    if (qLower) {
      const searchableText = [
        college.name,
        college.city,
        college.state,
        college.region,
        college.size,
        college.climate_tag,
        college.majors.join(" "),
      ]
        .join(" ")
        .toLowerCase();

      const hasMatchedClue = Boolean(
        clues.size || clues.region || clues.climate || clues.major
      );
      if (!hasMatchedClue && !searchableText.includes(qLower)) {
        return false;
      }
    }

    return true;
  });

  renderColleges(filtered);
}

async function init() {
  try {
    const [collegesRes, majorsRes, climateRes] = await Promise.all([
      fetch(DATA_PATHS.colleges),
      fetch(DATA_PATHS.majors),
      fetch(DATA_PATHS.climate),
    ]);

    if (!collegesRes.ok || !majorsRes.ok || !climateRes.ok) {
      throw new Error("One or more CSV files could not be loaded from data/.");
    }

    const [collegesText, majorsText, climateText] = await Promise.all([
      collegesRes.text(),
      majorsRes.text(),
      climateRes.text(),
    ]);

    const collegesRows = parseCSV(collegesText);
    const majorsRows = parseCSV(majorsText);
    const climateRows = parseCSV(climateText);

    const majorsByCollege = new Map();
    majorsRows.forEach((row) => {
      const id = row.college_id;
      const major = row.major;
      if (!id || !major) return;
      if (!majorsByCollege.has(id)) {
        majorsByCollege.set(id, []);
      }
      majorsByCollege.get(id).push(major);
    });

    const climateByState = new Map();
    climateRows.forEach((row) => {
      if (row.state) {
        climateByState.set(row.state.toUpperCase(), row);
      }
    });

    allColleges = collegesRows.map((row) => {
      const stateKey = (row.state || "").toUpperCase();
      const climateInfo = climateByState.get(stateKey) || {};
      return {
        ...row,
        region: row.region || climateInfo.region || "",
        climate_tag: climateInfo.climate_tag || "",
        majors: majorsByCollege.get(row.college_id) || [],
      };
    });

    populateSelect(
      regionFilter,
      allColleges.map((c) => c.region)
    );
    populateSelect(
      climateFilter,
      allColleges.map((c) => c.climate_tag)
    );
    populateSelect(
      majorFilter,
      allColleges.flatMap((c) => c.majors)
    );
    populateSelect(
      sizeFilter,
      allColleges.map((c) => c.size)
    );

    renderColleges(allColleges);
  } catch (err) {
    console.error(err);
    resultsContainer.innerHTML = `<p>Could not load dataset files. Make sure <code>data/colleges.csv</code>, <code>data/majors.csv</code>, and <code>data/region_climate.csv</code> exist and are valid CSVs.</p>`;
  }
}

[searchInput, regionFilter, climateFilter, majorFilter, sizeFilter].forEach(
  (el) => {
    el.addEventListener("input", applyFilters);
    el.addEventListener("change", applyFilters);
  }
);

init();

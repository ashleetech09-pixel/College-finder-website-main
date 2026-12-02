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
  Engineering: ["engineering", "engineer", "aerospace", "biomedical", "mechanical", "electrical", "civil", "chemical", "industrial", "nuclear"],
  "Computer Science": ["computer science", "cs", "software", "coding", "programming", "artificial intelligence", "ai", "data science", "cybersecurity"],
  Robotics: ["robotics", "robot"],
  Physics: ["physics", "astrophysics"],
  Business: ["business", "finance", "management", "economics"],
  Biology: ["biology", "bio", "bioengineering", "pre-med", "premed"],
  Psychology: ["psychology", "psych"],
};

let allColleges = [];

const searchInput = document.getElementById("search-input");
const regionFilter = document.getElementById("region-filter");
const climateFilter = document.getElementById("climate-filter");
const majorFilter = document.getElementById("major-filter");
const sizeFilter = document.getElementById("size-filter");

// Optional extra filter elements (safe if omitted in HTML)
const rankingFilter = document.getElementById("ranking-filter");
const campusLifeFilter = document.getElementById("campus-life-filter");
const rigorFilter = document.getElementById("rigor-filter");
const maxTuitionInput = document.getElementById("max-tuition-filter");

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
  if (!selectEl) return;
  const currentValue = selectEl.value;
  const firstOption = selectEl.options[0];
  selectEl.innerHTML = "";
  if (firstOption) selectEl.appendChild(firstOption);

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

function populateGroupedMajorSelect(selectEl, colleges) {
  if (!selectEl) return;
  const currentValue = selectEl.value;
  const firstOption = selectEl.options[0];
  selectEl.innerHTML = "";
  if (firstOption) selectEl.appendChild(firstOption);

  const grouped = new Map();
  colleges.forEach((college) => {
    (college.majors || []).forEach(({ discipline_category, major }) => {
      const cat = discipline_category || "Other";
      if (!grouped.has(cat)) grouped.set(cat, new Set());
      grouped.get(cat).add(major);
    });
  });

  [...grouped.keys()]
    .sort((a, b) => a.localeCompare(b))
    .forEach((category) => {
      const optgroup = document.createElement("optgroup");
      optgroup.label = category;

      const allInCategory = document.createElement("option");
      allInCategory.value = `category:${category}`;
      allInCategory.textContent = `All ${category}`;
      optgroup.appendChild(allInCategory);

      [...grouped.get(category)]
        .sort((a, b) => a.localeCompare(b))
        .forEach((major) => {
          const option = document.createElement("option");
          option.value = `major:${major}`;
          option.textContent = major;
          optgroup.appendChild(option);
        });

      selectEl.appendChild(optgroup);
    });

  if ([...selectEl.options].some((opt) => opt.value === currentValue)) {
    selectEl.value = currentValue;
  }
}

function matchesMajorFilter(college, selectedMajor) {
  if (!selectedMajor) return true;
  const majors = college.majors || [];

  if (selectedMajor.startsWith("category:")) {
    const targetCategory = selectedMajor.slice("category:".length).toLowerCase();
    return majors.some(
      (m) => (m.discipline_category || "").toLowerCase() === targetCategory
    );
  }

  const targetMajor = selectedMajor.startsWith("major:")
    ? selectedMajor.slice("major:".length).toLowerCase()
    : selectedMajor.toLowerCase();

  return majors.some((m) => m.major.toLowerCase() === targetMajor);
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

    const detailParts = [];
    if (college.tuition_annual) {
      detailParts.push(`Tuition: $${college.tuition_annual.toLocaleString()}/yr`);
    }
    if (college.ranking_tier) {
      detailParts.push(`Ranking: ${college.ranking_tier}`);
    }
    if (college.course_rigor) {
      detailParts.push(`Rigor: ${college.course_rigor}`);
    }
    if (college.campus_life) {
      detailParts.push(`Campus Life: ${college.campus_life}`);
    }

    const majorsHTML = college.majors.length
      ? college.majors
          .map(
            (m) =>
              `<span class="major-tag" title="${escapeHTML(m.discipline_category)}">${escapeHTML(m.major)}</span>`
          )
          .join("")
      : `<span class="major-tag">Majors listed in dataset</span>`;

    const safeUrl =
      college.url && /^https?:\/\//i.test(college.url) ? college.url : "";
    const linkHTML = safeUrl
      ? `<a href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer">Visit Website →</a>`
      : "";

    card.innerHTML = `
      <div>
        <h2>${escapeHTML(college.name || "Untitled College")}</h2>
        <p class="college-meta">${escapeHTML(metaParts.join(" • "))}</p>
        ${
          detailParts.length
            ? `<p class="college-details">${escapeHTML(detailParts.join(" • "))}</p>`
            : ""
        }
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
  const rawQuery = searchInput ? searchInput.value.trim() : "";
  const qLower = rawQuery.toLowerCase();
  const clues = extractQueryClues(rawQuery);

  const selectedRegion = (regionFilter && regionFilter.value) || clues.region || "";
  const selectedClimate =
    (climateFilter && climateFilter.value) || clues.climate || "";
  const selectedMajor = (majorFilter && majorFilter.value) || clues.major || "";
  const selectedSize = (sizeFilter && sizeFilter.value) || clues.size || "";

  const selectedRanking = rankingFilter ? rankingFilter.value : "";
  const selectedCampusLife = campusLifeFilter ? campusLifeFilter.value : "";
  const selectedRigor = rigorFilter ? rigorFilter.value : "";
  const maxTuition =
    maxTuitionInput && maxTuitionInput.value
      ? Number(maxTuitionInput.value)
      : null;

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

    if (!matchesMajorFilter(college, selectedMajor)) {
      return false;
    }

    if (
      selectedRanking &&
      college.ranking_tier.toLowerCase() !== selectedRanking.toLowerCase()
    ) {
      return false;
    }

    if (
      selectedCampusLife &&
      college.campus_life.toLowerCase() !== selectedCampusLife.toLowerCase()
    ) {
      return false;
    }

    if (
      selectedRigor &&
      college.course_rigor.toLowerCase() !== selectedRigor.toLowerCase()
    ) {
      return false;
    }

    if (
      maxTuition !== null &&
      !Number.isNaN(maxTuition) &&
      college.tuition_annual > maxTuition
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
        college.ranking_tier,
        college.campus_life,
        college.course_rigor,
        college.majors.map((m) => `${m.discipline_category} ${m.major}`).join(" "),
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
      const id = String(row.college_id || "").trim();
      const major = String(row.major || "").trim();
      const category =
        String(row.discipline_category || "Other").trim() || "Other";
      if (!id || !major) return;

      if (!majorsByCollege.has(id)) {
        majorsByCollege.set(id, []);
      }

      const list = majorsByCollege.get(id);
      const duplicate = list.some(
        (item) =>
          item.discipline_category.toLowerCase() === category.toLowerCase() &&
          item.major.toLowerCase() === major.toLowerCase()
      );
      if (!duplicate) {
        list.push({ discipline_category: category, major });
      }
    });

    const climateByState = new Map();
    climateRows.forEach((row) => {
      if (row.state) {
        climateByState.set(row.state.toUpperCase(), row);
      }
    });

    allColleges = collegesRows.map((row) => {
      const id = String(row.college_id || "").trim();
      const stateKey = (row.state || "").toUpperCase();
      const climateInfo = climateByState.get(stateKey) || {};
      const parsedTuition = Number(String(row.tuition_annual || "").replace(/[^0-9.]/g, ""));

      return {
        ...row,
        college_id: id,
        region: row.region || climateInfo.region || "",
        climate_tag: row.climate_tag || climateInfo.climate_tag || "",
        tuition_annual: Number.isFinite(parsedTuition) && parsedTuition > 0 ? parsedTuition : 0,
        ranking_tier: String(row.ranking_tier || "").trim(),
        campus_life: String(row.campus_life || "").trim(),
        course_rigor: String(row.course_rigor || "").trim(),
        majors: majorsByCollege.get(id) || [],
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
    populateGroupedMajorSelect(majorFilter, allColleges);
    populateSelect(
      sizeFilter,
      allColleges.map((c) => c.size)
    );
    populateSelect(
      rankingFilter,
      allColleges.map((c) => c.ranking_tier)
    );
    populateSelect(
      campusLifeFilter,
      allColleges.map((c) => c.campus_life)
    );
    populateSelect(
      rigorFilter,
      allColleges.map((c) => c.course_rigor)
    );

    renderColleges(allColleges);
  } catch (err) {
    console.error(err);
    resultsContainer.innerHTML = `<p>Could not load dataset files. Make sure <code>data/colleges.csv</code>, <code>data/majors.csv</code>, and <code>data/region_climate.csv</code> exist and are valid CSVs.</p>`;
  }
}

[
  searchInput,
  regionFilter,
  climateFilter,
  majorFilter,
  sizeFilter,
  rankingFilter,
  campusLifeFilter,
  rigorFilter,
  maxTuitionInput,
]
  .filter(Boolean)
  .forEach((el) => {
    el.addEventListener("input", applyFilters);
    el.addEventListener("change", applyFilters);
  });

init();

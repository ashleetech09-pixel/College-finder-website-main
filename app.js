const DATA_PATHS = {
  colleges: "data/colleges.csv",
  majors: "data/majors.csv",
  climate: "data/region_climate.csv",
};

const SIZE_CLUES = {
  Small: ["small", "tiny", "intimate"],
  Medium: ["medium", "mid-size", "midsize"],
  Large: ["large", "big", "huge", "massive"],
};

const REGION_CLUES = {
  Northeast: ["northeast", "new england", "east coast"],
  Southeast: ["southeast", "south"],
  Midwest: ["midwest", "mid-west"],
  Southwest: ["southwest", "south-west"],
  West: ["west", "west coast", "pacific"],
};

const CLIMATE_CLUES = {
  "Cold & Four-Season": ["cold", "snow", "winter", "four-season", "four season"],
  "Warm & Humid": ["warm", "humid", "tropical"],
  "Hot & Sunny": ["hot", "sunny", "desert", "dry"],
  "Mild & Temperate": ["mild", "temperate", "moderate weather"],
};

const MAJOR_CLUES = {
  "Computer Science": ["computer science", "cs", "software", "coding", "ai", "artificial intelligence"],
  "Robotics": ["robotics", "robot"],
  "Mechanical Engineering": ["mechanical engineering", "mechanical"],
  "Electrical Engineering": ["electrical engineering", "electrical", "circuits"],
  "Aerospace Engineering": ["aerospace", "aviation", "space"],
  "Biomedical Engineering": ["biomedical", "bioengineering"],
  "Engineering": ["engineering", "engineer", "stem"],
};

const RANKING_CLUES = {
  "Top 10": ["top 10", "top ten"],
  "Top 25": ["top 25", "top twenty-five", "top twenty five"],
  "Top 50": ["top 50", "top fifty"],
  "Top 100": ["top 100", "top hundred"],
};

const RIGOR_CLUES = {
  "Very High": ["very high", "intense", "brutal", "grueling", "heavy workload"],
  High: ["high", "rigorous", "challenging", "hard", "demanding"],
  Moderate: ["moderate", "balanced", "manageable", "relaxed", "chill"],
};

const CAMPUS_LIFE_CLUES = {
  "Vibrant & Active": ["vibrant", "active", "lively", "social", "clubs", "events"],
  "Greek & Athletics": ["greek", "frat", "sorority", "athletics", "sports", "tailgate"],
  "City-Integrated": ["city", "urban", "downtown", "city life"],
  "Quiet & Tight-Knit": ["quiet", "tight-knit", "tight knit", "close-knit", "close knit", "peaceful"],
};

const RANKING_ORDER = ["Top 10", "Top 25", "Top 50", "Top 100"];

const searchInput = document.getElementById("search-input");
const regionFilter = document.getElementById("region-filter");
const climateFilter = document.getElementById("climate-filter");
const majorFilter = document.getElementById("major-filter");
const sizeFilter = document.getElementById("size-filter");
const rankingFilter = document.getElementById("ranking-filter");
const campusLifeFilter = document.getElementById("campus-life-filter");
const rigorFilter = document.getElementById("rigor-filter");
const maxTuitionInput = document.getElementById("max-tuition-filter");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const resultsContainer = document.getElementById("results");

let allColleges = [];

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim());
    const row = {};
    headers.forEach((h, i) => {
      row[h] = values[i] ?? "";
    });
    return row;
  });
}

function parseMaxTuitionFromQuery(qLower) {
  const dollarOrKMatch = qLower.match(
    /(?:under|below|max|maximum|less than|up to)?\s*\$?\s*([\d,]+(?:\.\d+)?)\s*(k)?/i
  );
  if (dollarOrKMatch) {
    const rawNum = Number(dollarOrKMatch[1].replace(/,/g, ""));
    const hasK = Boolean(dollarOrKMatch[2]);
    const hasBudgetWord =
      /\b(under|below|max|maximum|budget|tuition|cost|less than|up to|\$|\dk)\b/i.test(
        qLower
      );
    if (Number.isFinite(rawNum) && rawNum > 0 && hasBudgetWord) {
      return hasK || rawNum < 200 ? Math.round(rawNum * 1000) : Math.round(rawNum);
    }
  }
  if (/\b(cheap|inexpensive|affordable|low cost|low-cost|budget)\b/i.test(qLower)) {
    return 20000;
  }
  return null;
}

function extractQueryClues(queryText) {
  const q = queryText.toLowerCase();
  const detected = {
    size: null,
    region: null,
    climate: null,
    major: null,
    ranking: null,
    rigor: null,
    campusLife: null,
    maxTuition: parseMaxTuitionFromQuery(q),
  };

  for (const [label, clues] of Object.entries(SIZE_CLUES)) {
    if (clues.some((c) => q.includes(c))) { detected.size = label; break; }
  }
  for (const [label, clues] of Object.entries(REGION_CLUES)) {
    if (clues.some((c) => q.includes(c))) { detected.region = label; break; }
  }
  for (const [label, clues] of Object.entries(CLIMATE_CLUES)) {
    if (clues.some((c) => q.includes(c))) { detected.climate = label; break; }
  }
  for (const [label, clues] of Object.entries(MAJOR_CLUES)) {
    if (clues.some((c) => q.includes(c))) { detected.major = label; break; }
  }
  for (const [label, clues] of Object.entries(RANKING_CLUES)) {
    if (clues.some((c) => q.includes(c))) { detected.ranking = label; break; }
  }
  for (const [label, clues] of Object.entries(RIGOR_CLUES)) {
    if (clues.some((c) => q.includes(c))) { detected.rigor = label; break; }
  }
  for (const [label, clues] of Object.entries(CAMPUS_LIFE_CLUES)) {
    if (clues.some((c) => q.includes(c))) { detected.campusLife = label; break; }
  }
  return detected;
}

function matchesMajorFilter(college, selectedMajor) {
  if (!selectedMajor) return true;
  const target = selectedMajor.toLowerCase();
  if (target.startsWith("cat:")) {
    const cat = target.slice(4);
    return college.majors.some((m) => m.discipline_category.toLowerCase() === cat);
  }
  return college.majors.some(
    (m) =>
      m.major.toLowerCase() === target ||
      m.discipline_category.toLowerCase() === target
  );
}

function populateSelect(selectEl, values, customOrder = null) {
  if (!selectEl) return;
  const firstOption = selectEl.options[0];
  selectEl.innerHTML = "";
  if (firstOption) selectEl.appendChild(firstOption);

  const uniqueVals = [...new Set(values.filter(Boolean))];
  const sortedVals = customOrder
    ? [
        ...customOrder.filter((v) => uniqueVals.includes(v)),
        ...uniqueVals.filter((v) => !customOrder.includes(v)).sort(),
      ]
    : uniqueVals.sort((a, b) => a.localeCompare(b));

  sortedVals.forEach((val) => {
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = val;
    selectEl.appendChild(opt);
  });
}

function populateMajorSelect(majorsRows) {
  if (!majorFilter) return;
  const firstOption = majorFilter.options[0];
  majorFilter.innerHTML = "";
  if (firstOption) majorFilter.appendChild(firstOption);

  const byCategory = new Map();
  majorsRows.forEach((row) => {
    const cat = row.discipline_category || "Other";
    const maj = row.major;
    if (!maj) return;
    if (!byCategory.has(cat)) byCategory.set(cat, new Set());
    byCategory.get(cat).add(maj);
  });

  [...byCategory.keys()].sort((a, b) => a.localeCompare(b)).forEach((cat) => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = cat;

    const allCatOpt = document.createElement("option");
    allCatOpt.value = `cat:${cat}`;
    allCatOpt.textContent = `All ${cat}`;
    optgroup.appendChild(allCatOpt);

    [...byCategory.get(cat)].sort((a, b) => a.localeCompare(b)).forEach((maj) => {
      const opt = document.createElement("option");
      opt.value = maj;
      opt.textContent = maj;
      optgroup.appendChild(opt);
    });

    majorFilter.appendChild(optgroup);
  });
}

function renderColleges(list) {
  if (!resultsContainer) return;
  if (!list.length) {
    resultsContainer.innerHTML = "<p>No matching colleges found. Try adjusting or resetting your filters.</p>";
    return;
  }

  resultsContainer.innerHTML = list
    .map((c) => {
      const tuitionText = c.tuition_annual ? `$${c.tuition_annual.toLocaleString()}/yr` : "Tuition N/A";
      const tagsHtml = c.majors
        .slice(0, 6)
        .map((m) => `<span class="major-tag">${m.major}</span>`)
        .join("");

      return `
        <article class="college-card">
          <div>
            <h2>${c.name}</h2>
            <p class="college-meta">${c.city}, ${c.state} • ${c.region} • ${c.climate_tag}</p>
            <p class="college-meta">Size: ${c.size} • Ranking: ${c.ranking_tier || "N/A"} • Tuition: ${tuitionText}</p>
            <p class="college-meta">Rigor: ${c.course_rigor || "N/A"} • Campus Life: ${c.campus_life || "N/A"}</p>
          </div>
          <div class="college-majors">${tagsHtml}</div>
          ${c.url ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer">Visit Website →</a>` : ""}
        </article>
      `;
    })
    .join("");
}

function applyFilters() {
  const rawQuery = searchInput ? searchInput.value.trim() : "";
  const qLower = rawQuery.toLowerCase();
  const clues = extractQueryClues(rawQuery);

  const selectedRegion = (regionFilter && regionFilter.value) || clues.region || "";
  const selectedClimate = (climateFilter && climateFilter.value) || clues.climate || "";
  const selectedMajor = (majorFilter && majorFilter.value) || clues.major || "";
  const selectedSize = (sizeFilter && sizeFilter.value) || clues.size || "";
  const selectedRanking = (rankingFilter && rankingFilter.value) || clues.ranking || "";
  const selectedCampusLife = (campusLifeFilter && campusLifeFilter.value) || clues.campusLife || "";
  const selectedRigor = (rigorFilter && rigorFilter.value) || clues.rigor || "";

  const uiMaxTuition =
    maxTuitionInput && maxTuitionInput.value !== "" ? Number(maxTuitionInput.value) : null;
  const effectiveMaxTuition =
    uiMaxTuition !== null && !Number.isNaN(uiMaxTuition) ? uiMaxTuition : clues.maxTuition;

  const filtered = allColleges.filter((college) => {
    if (selectedRegion && college.region.toLowerCase() !== selectedRegion.toLowerCase()) return false;
    if (selectedClimate && college.climate_tag.toLowerCase() !== selectedClimate.toLowerCase()) return false;
    if (selectedSize && college.size.toLowerCase() !== selectedSize.toLowerCase()) return false;
    if (!matchesMajorFilter(college, selectedMajor)) return false;
    if (selectedRanking && college.ranking_tier.toLowerCase() !== selectedRanking.toLowerCase()) return false;
    if (selectedCampusLife && college.campus_life.toLowerCase() !== selectedCampusLife.toLowerCase()) return false;
    if (selectedRigor && college.course_rigor.toLowerCase() !== selectedRigor.toLowerCase()) return false;
    if (effectiveMaxTuition !== null && college.tuition_annual > 0 && college.tuition_annual > effectiveMaxTuition) {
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

      const hasAnyClue = Boolean(
        clues.size ||
          clues.region ||
          clues.climate ||
          clues.major ||
          clues.ranking ||
          clues.rigor ||
          clues.campusLife ||
          clues.maxTuition !== null
      );

      if (!hasAnyClue && !searchableText.includes(qLower)) return false;
    }

    return true;
  });

  renderColleges(filtered);
}

async function init() {
  const [collegesRes, majorsRes, climateRes] = await Promise.all([
    fetch(DATA_PATHS.colleges),
    fetch(DATA_PATHS.majors),
    fetch(DATA_PATHS.climate),
  ]);

  const collegesRows = parseCSV(await collegesRes.text());
  const majorsRows = parseCSV(await majorsRes.text());
  const climateRows = parseCSV(await climateRes.text());

  const climateByState = new Map(
    climateRows.map((r) => [r.state.toUpperCase(), r.climate_tag])
  );

  const majorsByCollege = new Map();
  majorsRows.forEach((r) => {
    const id = String(r.college_id);
    if (!majorsByCollege.has(id)) majorsByCollege.set(id, []);
    majorsByCollege.get(id).push({
      discipline_category: r.discipline_category,
      major: r.major,
    });
  });

  allColleges = collegesRows.map((row) => {
    const id = String(row.college_id);
    return {
      college_id: id,
      name: row.name,
      city: row.city,
      state: row.state,
      region: row.region,
      size: row.size,
      enrollment: Number(row.enrollment) || 0,
      url: row.url,
      tuition_annual: Number(row.tuition_annual) || 0,
      ranking_tier: row.ranking_tier,
      campus_life: row.campus_life,
      course_rigor: row.course_rigor,
      climate_tag: climateByState.get(row.state.toUpperCase()) || "",
      majors: majorsByCollege.get(id) || [],
    };
  });

  populateSelect(regionFilter, allColleges.map((c) => c.region));
  populateSelect(climateFilter, allColleges.map((c) => c.climate_tag));
  populateMajorSelect(majorsRows);
  populateSelect(sizeFilter, allColleges.map((c) => c.size));
  populateSelect(rankingFilter, allColleges.map((c) => c.ranking_tier), RANKING_ORDER);
  populateSelect(campusLifeFilter, allColleges.map((c) => c.campus_life));
  populateSelect(rigorFilter, allColleges.map((c) => c.course_rigor));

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

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      [
        regionFilter,
        climateFilter,
        majorFilter,
        sizeFilter,
        rankingFilter,
        campusLifeFilter,
        rigorFilter,
      ]
        .filter(Boolean)
        .forEach((el) => { el.value = ""; });
      if (maxTuitionInput) maxTuitionInput.value = "";
      applyFilters();
    });
  }

  applyFilters();
}

init();

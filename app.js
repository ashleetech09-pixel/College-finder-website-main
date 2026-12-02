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

function parseMaxTuitionFromQuery(qLower) {
  // Matches patterns like "under $20k", "max 25000", "below $30,000", "$15k or less"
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
      return hasK || rawNum < 200 ? Math.round(rawNum * (hasK ? 1000 : 1000)) : Math.round(rawNum);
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

  for (const [label, clues] of Object.entries(RANKING_CLUES)) {
    if (clues.some((c) => q.includes(c))) {
      detected.ranking = label;
      break;
    }
  }

  for (const [label, clues] of Object.entries(RIGOR_CLUES)) {
    if (clues.some((c) => q.includes(c))) {
      detected.rigor = label;
      break;
    }
  }

  for (const [label, clues] of Object.entries(CAMPUS_LIFE_CLUES)) {
    if (clues.some((c) => q.includes(c))) {
      detected.campusLife = label;
      break;
    }
  }

  return detected;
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

  const selectedRanking =
    (rankingFilter && rankingFilter.value) || clues.ranking || "";
  const selectedCampusLife =
    (campusLifeFilter && campusLifeFilter.value) || clues.campusLife || "";
  const selectedRigor = (rigorFilter && rigorFilter.value) || clues.rigor || "";

  const uiMaxTuition =
    maxTuitionInput && maxTuitionInput.value !== ""
      ? Number(maxTuitionInput.value)
      : null;
  const effectiveMaxTuition =
    uiMaxTuition !== null && !Number.isNaN(uiMaxTuition)
      ? uiMaxTuition
      : clues.maxTuition;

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
      effectiveMaxTuition !== null &&
      college.tuition_annual > 0 &&
      college.tuition_annual > effectiveMaxTuition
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

      // If no specific filter clue matched, allow general keyword search (e.g., school name or city)
      if (!hasAnyClue && !searchableText.includes(qLower)) {
        return false;
      }
    }

    return true;
  });

  renderColleges(filtered);
}

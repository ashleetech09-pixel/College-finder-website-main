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
  "Warm & Sunny": ["warm", "sunny", "hot", "tropical", "mild", "beach"],
  "Warm & Humid": ["humid", "warm and humid"]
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

// Embedded fallback data compiled from actual CSVs if fetch fails
const FALLBACK_COLLEGES = [
  {
    "college_id": 1,
    "name": "Massachusetts Institute of Technology",
    "city": "Cambridge",
    "state": "MA",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 11900,
    "url": "https://www.mit.edu",
    "tuition_annual": 60156,
    "ranking_tier": "Top 10",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High"
  },
  {
    "college_id": 2,
    "name": "Georgia Institute of Technology",
    "city": "Atlanta",
    "state": "GA",
    "region": "Southeast",
    "size": "Large",
    "enrollment": 47000,
    "url": "https://www.gatech.edu",
    "tuition_annual": 12852,
    "ranking_tier": "Top 25",
    "campus_life": "Greek & Athletics",
    "course_rigor": "Very High"
  },
  {
    "college_id": 3,
    "name": "Carnegie Mellon University",
    "city": "Pittsburgh",
    "state": "PA",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 16000,
    "url": "https://www.cmu.edu",
    "tuition_annual": 62260,
    "ranking_tier": "Top 25",
    "campus_life": "City-Integrated",
    "course_rigor": "Very High"
  },
  {
    "college_id": 4,
    "name": "Purdue University",
    "city": "West Lafayette",
    "state": "IN",
    "region": "Midwest",
    "size": "Large",
    "enrollment": 52000,
    "url": "https://www.purdue.edu",
    "tuition_annual": 9992,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High"
  },
  {
    "college_id": 5,
    "name": "California Institute of Technology",
    "city": "Pasadena",
    "state": "CA",
    "region": "West",
    "size": "Small",
    "enrollment": 2400,
    "url": "https://www.caltech.edu",
    "tuition_annual": 63255,
    "ranking_tier": "Top 10",
    "campus_life": "Quiet & Tight-Knit",
    "course_rigor": "Very High"
  },
  {
    "college_id": 6,
    "name": "Cornell University",
    "city": "Ithaca",
    "state": "NY",
    "region": "Northeast",
    "size": "Large",
    "enrollment": 25000,
    "url": "https://www.cornell.edu",
    "tuition_annual": 65204,
    "ranking_tier": "Top 25",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High"
  },
  {
    "college_id": 7,
    "name": "Michigan Technological University",
    "city": "Houghton",
    "state": "MI",
    "region": "Midwest",
    "size": "Medium",
    "enrollment": 7200,
    "url": "https://www.mtu.edu",
    "tuition_annual": 18668,
    "ranking_tier": "Top 100",
    "campus_life": "Quiet & Tight-Knit",
    "course_rigor": "High"
  },
  {
    "college_id": 8,
    "name": "New Jersey Institute of Technology",
    "city": "Newark",
    "state": "NJ",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 12500,
    "url": "https://www.njit.edu",
    "tuition_annual": 19248,
    "ranking_tier": "Top 100",
    "campus_life": "City-Integrated",
    "course_rigor": "High"
  },
  {
    "college_id": 9,
    "name": "Arizona State University",
    "city": "Tempe",
    "state": "AZ",
    "region": "Southwest",
    "size": "Large",
    "enrollment": 79000,
    "url": "https://www.asu.edu",
    "tuition_annual": 12051,
    "ranking_tier": "Top 100",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Moderate"
  },
  {
    "college_id": 10,
    "name": "University of Washington",
    "city": "Seattle",
    "state": "WA",
    "region": "West",
    "size": "Large",
    "enrollment": 55000,
    "url": "https://www.washington.edu",
    "tuition_annual": 12643,
    "ranking_tier": "Top 50",
    "campus_life": "City-Integrated",
    "course_rigor": "High"
  },
  {
    "college_id": 11,
    "name": "University of Colorado Boulder",
    "city": "Boulder",
    "state": "CO",
    "region": "West",
    "size": "Large",
    "enrollment": 37000,
    "url": "https://www.colorado.edu",
    "tuition_annual": 14242,
    "ranking_tier": "Top 100",
    "campus_life": "Vibrant & Active",
    "course_rigor": "High"
  },
  {
    "college_id": 12,
    "name": "Northeastern University",
    "city": "Boston",
    "state": "MA",
    "region": "Northeast",
    "size": "Large",
    "enrollment": 36000,
    "url": "https://www.northeastern.edu",
    "tuition_annual": 63141,
    "ranking_tier": "Top 50",
    "campus_life": "City-Integrated",
    "course_rigor": "High"
  }
];
const FALLBACK_MAJORS = [
  {
    "college_id": 1,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 1,
    "discipline_category": "Engineering",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 1,
    "discipline_category": "Engineering",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 1,
    "discipline_category": "Engineering",
    "major": "Chemical Engineering"
  },
  {
    "college_id": 1,
    "discipline_category": "Engineering",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 1,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 1,
    "discipline_category": "Engineering",
    "major": "Nuclear Science and Engineering"
  },
  {
    "college_id": 1,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 1,
    "discipline_category": "Computer Science",
    "major": "Artificial Intelligence and Decision Making"
  },
  {
    "college_id": 1,
    "discipline_category": "Physical Sciences",
    "major": "Physics"
  },
  {
    "college_id": 1,
    "discipline_category": "Mathematics & Data",
    "major": "Mathematics"
  },
  {
    "college_id": 1,
    "discipline_category": "Social Sciences & Economics",
    "major": "Economics"
  },
  {
    "college_id": 2,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 2,
    "discipline_category": "Engineering",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 2,
    "discipline_category": "Engineering",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 2,
    "discipline_category": "Engineering",
    "major": "Civil Engineering"
  },
  {
    "college_id": 2,
    "discipline_category": "Engineering",
    "major": "Environmental Engineering"
  },
  {
    "college_id": 2,
    "discipline_category": "Engineering",
    "major": "Industrial Engineering"
  },
  {
    "college_id": 2,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 2,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 2,
    "discipline_category": "Business & Analytics",
    "major": "Business Administration"
  },
  {
    "college_id": 2,
    "discipline_category": "Physical Sciences",
    "major": "Physics"
  },
  {
    "college_id": 3,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 3,
    "discipline_category": "Engineering",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 3,
    "discipline_category": "Engineering",
    "major": "Chemical Engineering"
  },
  {
    "college_id": 3,
    "discipline_category": "Engineering",
    "major": "Electrical and Computer Engineering"
  },
  {
    "college_id": 3,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 3,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 3,
    "discipline_category": "Computer Science",
    "major": "Artificial Intelligence"
  },
  {
    "college_id": 3,
    "discipline_category": "Computer Science",
    "major": "Human-Computer Interaction"
  },
  {
    "college_id": 3,
    "discipline_category": "Mathematics & Data",
    "major": "Statistics and Data Science"
  },
  {
    "college_id": 3,
    "discipline_category": "Arts & Design",
    "major": "Computational and Design Studies"
  },
  {
    "college_id": 4,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 4,
    "discipline_category": "Engineering",
    "major": "Aeronautical and Astronautical Engineering"
  },
  {
    "college_id": 4,
    "discipline_category": "Engineering",
    "major": "Agricultural and Biological Engineering"
  },
  {
    "college_id": 4,
    "discipline_category": "Engineering",
    "major": "Civil Engineering"
  },
  {
    "college_id": 4,
    "discipline_category": "Engineering",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 4,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 4,
    "discipline_category": "Engineering",
    "major": "Nuclear Engineering"
  },
  {
    "college_id": 4,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 4,
    "discipline_category": "Life Sciences",
    "major": "Biological Sciences"
  },
  {
    "college_id": 4,
    "discipline_category": "Business & Analytics",
    "major": "Management"
  },
  {
    "college_id": 5,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 5,
    "discipline_category": "Engineering",
    "major": "Aerospace"
  },
  {
    "college_id": 5,
    "discipline_category": "Engineering",
    "major": "Bioengineering"
  },
  {
    "college_id": 5,
    "discipline_category": "Engineering",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 5,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 5,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 5,
    "discipline_category": "Physical Sciences",
    "major": "Physics"
  },
  {
    "college_id": 5,
    "discipline_category": "Physical Sciences",
    "major": "Astrophysics"
  },
  {
    "college_id": 5,
    "discipline_category": "Physical Sciences",
    "major": "Chemistry"
  },
  {
    "college_id": 5,
    "discipline_category": "Mathematics & Data",
    "major": "Mathematics"
  },
  {
    "college_id": 6,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 6,
    "discipline_category": "Engineering",
    "major": "Applied and Engineering Physics"
  },
  {
    "college_id": 6,
    "discipline_category": "Engineering",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 6,
    "discipline_category": "Engineering",
    "major": "Civil Engineering"
  },
  {
    "college_id": 6,
    "discipline_category": "Engineering",
    "major": "Environmental Engineering"
  },
  {
    "college_id": 6,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 6,
    "discipline_category": "Engineering",
    "major": "Operations Research and Engineering"
  },
  {
    "college_id": 6,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 6,
    "discipline_category": "Computer Science",
    "major": "Information Science"
  },
  {
    "college_id": 6,
    "discipline_category": "Life Sciences",
    "major": "Biological Sciences"
  },
  {
    "college_id": 6,
    "discipline_category": "Social Sciences & Economics",
    "major": "Economics"
  },
  {
    "college_id": 7,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 7,
    "discipline_category": "Engineering",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 7,
    "discipline_category": "Engineering",
    "major": "Civil Engineering"
  },
  {
    "college_id": 7,
    "discipline_category": "Engineering",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 7,
    "discipline_category": "Engineering",
    "major": "Environmental Engineering"
  },
  {
    "college_id": 7,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 7,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 7,
    "discipline_category": "Life Sciences",
    "major": "Environmental and Forestry Sciences"
  },
  {
    "college_id": 7,
    "discipline_category": "Physical Sciences",
    "major": "Geological and Mining Sciences"
  },
  {
    "college_id": 8,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 8,
    "discipline_category": "Engineering",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 8,
    "discipline_category": "Engineering",
    "major": "Chemical Engineering"
  },
  {
    "college_id": 8,
    "discipline_category": "Engineering",
    "major": "Civil Engineering"
  },
  {
    "college_id": 8,
    "discipline_category": "Engineering",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 8,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 8,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 8,
    "discipline_category": "Computer Science",
    "major": "Data Science"
  },
  {
    "college_id": 8,
    "discipline_category": "Arts & Design",
    "major": "Architecture"
  },
  {
    "college_id": 9,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 9,
    "discipline_category": "Engineering",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 9,
    "discipline_category": "Engineering",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 9,
    "discipline_category": "Engineering",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 9,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 9,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 9,
    "discipline_category": "Life Sciences",
    "major": "Biological Sciences"
  },
  {
    "college_id": 9,
    "discipline_category": "Life Sciences",
    "major": "Sustainability"
  },
  {
    "college_id": 9,
    "discipline_category": "Business & Analytics",
    "major": "Business"
  },
  {
    "college_id": 10,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 10,
    "discipline_category": "Engineering",
    "major": "Aeronautics and Astronautics"
  },
  {
    "college_id": 10,
    "discipline_category": "Engineering",
    "major": "Bioengineering"
  },
  {
    "college_id": 10,
    "discipline_category": "Engineering",
    "major": "Civil and Environmental Engineering"
  },
  {
    "college_id": 10,
    "discipline_category": "Engineering",
    "major": "Electrical and Computer Engineering"
  },
  {
    "college_id": 10,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 10,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 10,
    "discipline_category": "Computer Science",
    "major": "Data Science"
  },
  {
    "college_id": 10,
    "discipline_category": "Life Sciences",
    "major": "Marine and Environmental Sciences"
  },
  {
    "college_id": 11,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 11,
    "discipline_category": "Engineering",
    "major": "Aerospace Engineering Sciences"
  },
  {
    "college_id": 11,
    "discipline_category": "Engineering",
    "major": "Architectural Engineering"
  },
  {
    "college_id": 11,
    "discipline_category": "Engineering",
    "major": "Chemical and Biological Engineering"
  },
  {
    "college_id": 11,
    "discipline_category": "Engineering",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 11,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 11,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 11,
    "discipline_category": "Physical Sciences",
    "major": "Atmospheric and Oceanic Sciences"
  },
  {
    "college_id": 11,
    "discipline_category": "Physical Sciences",
    "major": "Physics"
  },
  {
    "college_id": 12,
    "discipline_category": "Engineering",
    "major": "Engineering"
  },
  {
    "college_id": 12,
    "discipline_category": "Engineering",
    "major": "Bioengineering"
  },
  {
    "college_id": 12,
    "discipline_category": "Engineering",
    "major": "Chemical Engineering"
  },
  {
    "college_id": 12,
    "discipline_category": "Engineering",
    "major": "Civil and Environmental Engineering"
  },
  {
    "college_id": 12,
    "discipline_category": "Engineering",
    "major": "Electrical and Computer Engineering"
  },
  {
    "college_id": 12,
    "discipline_category": "Engineering",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 12,
    "discipline_category": "Computer Science",
    "major": "Computer Science"
  },
  {
    "college_id": 12,
    "discipline_category": "Computer Science",
    "major": "Cybersecurity"
  },
  {
    "college_id": 12,
    "discipline_category": "Computer Science",
    "major": "Data Science"
  },
  {
    "college_id": 12,
    "discipline_category": "Business & Analytics",
    "major": "Finance"
  }
];
const FALLBACK_CLIMATE = [
  {
    "state": "AL",
    "region": "Southeast",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 48,
    "avg_summer_f": 80
  },
  {
    "state": "AK",
    "region": "West",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 6,
    "avg_summer_f": 56
  },
  {
    "state": "AZ",
    "region": "Southwest",
    "climate_tag": "Hot & Sunny",
    "avg_winter_f": 46,
    "avg_summer_f": 85
  },
  {
    "state": "AR",
    "region": "Southeast",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 42,
    "avg_summer_f": 80
  },
  {
    "state": "CA",
    "region": "West",
    "climate_tag": "Warm & Dry",
    "avg_winter_f": 47,
    "avg_summer_f": 74
  },
  {
    "state": "CO",
    "region": "West",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 27,
    "avg_summer_f": 68
  },
  {
    "state": "CT",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 29,
    "avg_summer_f": 71
  },
  {
    "state": "DE",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 36,
    "avg_summer_f": 76
  },
  {
    "state": "DC",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 38,
    "avg_summer_f": 79
  },
  {
    "state": "FL",
    "region": "Southeast",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 60,
    "avg_summer_f": 82
  },
  {
    "state": "GA",
    "region": "Southeast",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 47,
    "avg_summer_f": 80
  },
  {
    "state": "HI",
    "region": "West",
    "climate_tag": "Warm & Dry",
    "avg_winter_f": 70,
    "avg_summer_f": 78
  },
  {
    "state": "ID",
    "region": "West",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 28,
    "avg_summer_f": 67
  },
  {
    "state": "IL",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 28,
    "avg_summer_f": 74
  },
  {
    "state": "IN",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 30,
    "avg_summer_f": 74
  },
  {
    "state": "IA",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 22,
    "avg_summer_f": 72
  },
  {
    "state": "KS",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 33,
    "avg_summer_f": 78
  },
  {
    "state": "KY",
    "region": "Southeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 36,
    "avg_summer_f": 76
  },
  {
    "state": "LA",
    "region": "Southeast",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 53,
    "avg_summer_f": 82
  },
  {
    "state": "ME",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 19,
    "avg_summer_f": 67
  },
  {
    "state": "MD",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 36,
    "avg_summer_f": 76
  },
  {
    "state": "MA",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 29,
    "avg_summer_f": 71
  },
  {
    "state": "MI",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 24,
    "avg_summer_f": 69
  },
  {
    "state": "MN",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 14,
    "avg_summer_f": 69
  },
  {
    "state": "MS",
    "region": "Southeast",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 48,
    "avg_summer_f": 81
  },
  {
    "state": "MO",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 33,
    "avg_summer_f": 77
  },
  {
    "state": "MT",
    "region": "West",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 22,
    "avg_summer_f": 66
  },
  {
    "state": "NE",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 26,
    "avg_summer_f": 74
  },
  {
    "state": "NV",
    "region": "West",
    "climate_tag": "Warm & Dry",
    "avg_winter_f": 34,
    "avg_summer_f": 74
  },
  {
    "state": "NH",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 22,
    "avg_summer_f": 68
  },
  {
    "state": "NJ",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 34,
    "avg_summer_f": 74
  },
  {
    "state": "NM",
    "region": "Southwest",
    "climate_tag": "Warm & Dry",
    "avg_winter_f": 36,
    "avg_summer_f": 74
  },
  {
    "state": "NY",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 25,
    "avg_summer_f": 70
  },
  {
    "state": "NC",
    "region": "Southeast",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 42,
    "avg_summer_f": 77
  },
  {
    "state": "ND",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 12,
    "avg_summer_f": 69
  },
  {
    "state": "OH",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 30,
    "avg_summer_f": 72
  },
  {
    "state": "OK",
    "region": "Southwest",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 40,
    "avg_summer_f": 81
  },
  {
    "state": "OR",
    "region": "West",
    "climate_tag": "Cool & Rainy",
    "avg_winter_f": 35,
    "avg_summer_f": 65
  },
  {
    "state": "PA",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 30,
    "avg_summer_f": 71
  },
  {
    "state": "RI",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 31,
    "avg_summer_f": 70
  },
  {
    "state": "SC",
    "region": "Southeast",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 47,
    "avg_summer_f": 80
  },
  {
    "state": "SD",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 20,
    "avg_summer_f": 71
  },
  {
    "state": "TN",
    "region": "Southeast",
    "climate_tag": "Warm & Humid",
    "avg_winter_f": 40,
    "avg_summer_f": 77
  },
  {
    "state": "TX",
    "region": "Southwest",
    "climate_tag": "Hot & Sunny",
    "avg_winter_f": 49,
    "avg_summer_f": 83
  },
  {
    "state": "UT",
    "region": "West",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 29,
    "avg_summer_f": 71
  },
  {
    "state": "VT",
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 20,
    "avg_summer_f": 67
  },
  {
    "state": "VA",
    "region": "Southeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 37,
    "avg_summer_f": 75
  },
  {
    "state": "WA",
    "region": "West",
    "climate_tag": "Cool & Rainy",
    "avg_winter_f": 34,
    "avg_summer_f": 65
  },
  {
    "state": "WV",
    "region": "Southeast",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 33,
    "avg_summer_f": 71
  },
  {
    "state": "WI",
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 19,
    "avg_summer_f": 69
  },
  {
    "state": "WY",
    "region": "West",
    "climate_tag": "Cold & Four-Season",
    "avg_winter_f": 22,
    "avg_summer_f": 66
  }
];

function parseCSV(text) {
  const lines = text.split(/?
/).map(line => line.trim()).filter(line => line.length > 0);
  if (lines.length === 0) return [];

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
  checkClues(RIGOR_CLUES, 'academic_rigor');
  checkClues(CAMPUS_LIFE_CLUES, 'campus_life');
  return clues;
}

let allColleges = [];

async function init() {
  const resultsContainer = document.getElementById('results');
  let colleges, majors, climates;

  try {
    resultsContainer.innerHTML = '<p class="no-results">Loading datasets...</p>';
    const cacheBuster = `?t=${Date.now()}`;

    const [collegesRes, majorsRes, climateRes] = await Promise.all([
      fetch('data/colleges.csv' + cacheBuster),
      fetch('data/majors.csv' + cacheBuster),
      fetch('data/region_climate.csv' + cacheBuster)
    ]);

    if (!collegesRes.ok || !majorsRes.ok || !climateRes.ok) {
      throw new Error("Fetch status error");
    }

    const collegesText = await collegesRes.text();
    const majorsText = await majorsRes.text();
    const climateText = await climateRes.text();

    colleges = parseCSV(collegesText);
    majors = parseCSV(majorsText);
    climates = parseCSV(climateText);
    console.log("Successfully loaded data from CSV files.");
  } catch (err) {
    console.warn("Could not fetch CSV directly. Reverting to pre-compiled dataset.", err);
    colleges = FALLBACK_COLLEGES;
    majors = FALLBACK_MAJORS;
    climates = FALLBACK_CLIMATE;
  }

  const majorsMap = {};
  majors.forEach(m => {
    const id = String(m.college_id || m.id || "").trim();
    if (id) {
      if (!majorsMap[id]) majorsMap[id] = [];
      const name = m.major || m.major_name || "";
      if (name) majorsMap[id].push(name);
    }
  });

  const climateMap = {};
  climates.forEach(c => {
    const stateKey = String(c.state || "").trim().toUpperCase();
    if (stateKey) {
      climateMap[stateKey] = c.climate_tag || c.climate_type || "Moderate";
    }
  });

  allColleges = colleges.map(col => {
    const region = col.region || "";
    const collegeId = String(col.college_id || col.id || "").trim();
    const tuition = col.tuition_annual || col.tuition_out_state || "0";
    const stateVal = String(col.state || "").trim().toUpperCase();
    const rigor = col.course_rigor || col.academic_rigor || "N/A";

    return {
      college_id: collegeId,
      name: col.name || col.college_name || "Unnamed College",
      location: col.city && col.state ? `${col.city}, ${col.state}` : (col.location || "Unknown"),
      region: region,
      size: col.size || "Unknown",
      ranking_tier: col.ranking_tier || "N/A",
      campus_life: col.campus_life || "N/A",
      academic_rigor: rigor,
      tuition_out_state: tuition,
      majors: majorsMap[collegeId] || [],
      climate: climateMap[stateVal] || col.climate || "Moderate"
    };
  });

  populateDropdowns();
  renderColleges(allColleges);
  setupEventListeners();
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
      el.addEventListener('change', applyFilters);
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

    const targetRigor = queryClues.academic_rigor || null;
    if (targetRigor && col.academic_rigor !== targetRigor) return false;

    const targetCampus = queryClues.campus_life || null;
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

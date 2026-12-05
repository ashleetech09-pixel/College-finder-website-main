const SIZE_CLUES = {
  Small: ["small", "tiny", "intimate", "under 5000", "under 5k", "less than 5000", "less than 5k"],
  Medium: ["medium", "moderate", "mid-size", "midsize", "5000-15000", "5k-15k"],
  Large: ["large", "big", "huge", "massive", "over 15000", "over 15k"]
};

const REGION_CLUES = {
  Northeast: ["northeast", "new england", "east coast"],
  Southeast: ["southeast", "south", "southern"],
  Midwest: ["midwest", "great lakes"],
  Southwest: ["southwest", "southwestern"],
  West: ["west", "west coast", "pacific"]
};

const CLIMATE_CLUES = {
  "Cold & Four-Season": ["cold", "snow", "four-season", "four season", "four seasons", "winter"],
  "Warm & Humid": ["humid", "warm and humid", "tropical"],
  "Warm & Dry": ["warm and dry", "dry", "mild"],
  "Hot & Sunny": ["hot", "sunny", "warm"],
  "Cool & Rainy": ["rainy", "rain", "cool"]
};

const RIGOR_CLUES = {
  "Very High": ["very high", "very rigorous", "intense", "heavy workload"],
  High: ["high", "rigorous", "challenging", "demanding"],
  Moderate: ["moderate", "balanced", "manageable"]
};

const CAMPUS_LIFE_CLUES = {
  "Vibrant & Active": ["vibrant", "active", "social", "lively", "spirited"],
  "Greek & Athletics": ["greek", "athletics", "sports", "frat", "sorority"],
  "City-Integrated": ["city", "urban", "downtown"],
  "Quiet & Tight-Knit": ["quiet", "tight-knit", "tight knit", "close-knit", "studious", "focused"]
};

const DISCIPLINE_GROUPS = {
  "Engineering & Computer Science": [
    "computer science", "software", "data science", "artificial intelligence", "ai",
    "engineering", "mechanical", "electrical", "civil", "chemical", "biomedical",
    "aerospace", "robotics", "cybersecurity", "information systems"
  ],
  "Natural Sciences & Math": [
    "biology", "biochemistry", "chemistry", "physics", "mathematics", "math",
    "statistics", "environmental science", "neuroscience", "astronomy", "earth science"
  ],
  "Business, Economics & Policy": [
    "business", "finance", "accounting", "economics", "marketing", "management",
    "entrepreneurship", "public policy", "political science", "international relations"
  ],
  "Arts, Humanities & Social Sciences": [
    "psychology", "sociology", "history", "english", "literature", "philosophy",
    "communications", "journalism", "fine arts", "design", "architecture", "music", "theater"
  ],
  "Health & Pre-Med": [
    "nursing", "public health", "health sciences", "kinesiology", "pre-med", "pharmacy"
  ]
};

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
const SERVER_CLIMATE_BY_STATE = {
  "AL": {
    "region": "Southeast",
    "climate_tag": "Warm & Humid"
  },
  "AK": {
    "region": "West",
    "climate_tag": "Cold & Four-Season"
  },
  "AZ": {
    "region": "Southwest",
    "climate_tag": "Hot & Sunny"
  },
  "AR": {
    "region": "Southeast",
    "climate_tag": "Warm & Humid"
  },
  "CA": {
    "region": "West",
    "climate_tag": "Warm & Dry"
  },
  "CO": {
    "region": "West",
    "climate_tag": "Cold & Four-Season"
  },
  "CT": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "DE": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "DC": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "FL": {
    "region": "Southeast",
    "climate_tag": "Warm & Humid"
  },
  "GA": {
    "region": "Southeast",
    "climate_tag": "Warm & Humid"
  },
  "HI": {
    "region": "West",
    "climate_tag": "Warm & Dry"
  },
  "ID": {
    "region": "West",
    "climate_tag": "Cold & Four-Season"
  },
  "IL": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "IN": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "IA": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "KS": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "KY": {
    "region": "Southeast",
    "climate_tag": "Cold & Four-Season"
  },
  "LA": {
    "region": "Southeast",
    "climate_tag": "Warm & Humid"
  },
  "ME": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "MD": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "MA": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "MI": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "MN": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "MS": {
    "region": "Southeast",
    "climate_tag": "Warm & Humid"
  },
  "MO": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "MT": {
    "region": "West",
    "climate_tag": "Cold & Four-Season"
  },
  "NE": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "NV": {
    "region": "West",
    "climate_tag": "Warm & Dry"
  },
  "NH": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "NJ": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "NM": {
    "region": "Southwest",
    "climate_tag": "Warm & Dry"
  },
  "NY": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "NC": {
    "region": "Southeast",
    "climate_tag": "Warm & Humid"
  },
  "ND": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "OH": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "OK": {
    "region": "Southwest",
    "climate_tag": "Warm & Humid"
  },
  "OR": {
    "region": "West",
    "climate_tag": "Cool & Rainy"
  },
  "PA": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "RI": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "SC": {
    "region": "Southeast",
    "climate_tag": "Warm & Humid"
  },
  "SD": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "TN": {
    "region": "Southeast",
    "climate_tag": "Warm & Humid"
  },
  "TX": {
    "region": "Southwest",
    "climate_tag": "Hot & Sunny"
  },
  "UT": {
    "region": "West",
    "climate_tag": "Cold & Four-Season"
  },
  "VT": {
    "region": "Northeast",
    "climate_tag": "Cold & Four-Season"
  },
  "VA": {
    "region": "Southeast",
    "climate_tag": "Cold & Four-Season"
  },
  "WA": {
    "region": "West",
    "climate_tag": "Cool & Rainy"
  },
  "WV": {
    "region": "Southeast",
    "climate_tag": "Cold & Four-Season"
  },
  "WI": {
    "region": "Midwest",
    "climate_tag": "Cold & Four-Season"
  },
  "WY": {
    "region": "West",
    "climate_tag": "Cold & Four-Season"
  }
};

let allColleges = [];

function parseCSV(text) {
  const lines = text
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line.length > 0);
  if (lines.length < 2) return [];

  const headers = splitCSVLine(lines[0]).map(h => h.trim().replace(/^\uFEFF/, ""));
  return lines.slice(1).map(line => {
    const values = splitCSVLine(line);
    const row = {};
    headers.forEach((header, idx) => {
      row[header] = (values[idx] ?? "").trim().replace(/^"|"$/g, "");
    });
    return row;
  });
}

function splitCSVLine(line) {
  const out = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      out.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  out.push(current);
  return out;
}

function parseMaxTuitionFromQuery(query) {
  const match = query.match(/(?:under|below|max|maximum|less than|up to)?\s*\$?\s*([\d,]+(?:\.\d+)?)\s*(k)?/i);
  if (match) {
    const hasBudgetContext = /\b(under|below|max|maximum|tuition|cost|budget|less than|up to|\$|\dk)\b/i.test(query);
    const num = Number(match[1].replace(/,/g, ""));
    if (hasBudgetContext && Number.isFinite(num) && num > 0) {
      const hasK = Boolean(match[2]);
      return hasK || num < 200 ? Math.round(num * 1000) : Math.round(num);
    }
  }
  if (/\b(cheap|affordable|inexpensive|low cost|budget)\b/i.test(query)) {
    return 20000;
  }
  return null;
}

function extractQueryClues(query) {
  const q = query.toLowerCase();
  const clues = {
    size: null,
    region: null,
    climate: null,
    rigor: null,
    campusLife: null,
    maxTuition: parseMaxTuitionFromQuery(q)
  };

  const matchMap = (map, key) => {
    for (const [label, phrases] of Object.entries(map)) {
      if (phrases.some(p => q.includes(p))) {
        clues[key] = label;
        return;
      }
    }
  };

  matchMap(SIZE_CLUES, "size");
  matchMap(REGION_CLUES, "region");
  matchMap(CLIMATE_CLUES, "climate");
  matchMap(RIGOR_CLUES, "rigor");
  matchMap(CAMPUS_LIFE_CLUES, "campusLife");
  return clues;
}

function stripMatchedClues(query) {
  return query
    .toLowerCase()
    .replace(/(?:under|below|max|maximum|less than|up to)?\s*\$?\s*[\d,]+(?:\.\d+)?\s*k?\b/gi, " ")
    .replace(/\b(cheap|affordable|inexpensive|low cost|budget|tuition|cost)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildClimateLookup(climateRows) {
  const lookup = { ...SERVER_CLIMATE_BY_STATE };
  climateRows.forEach(r => {
    const st = String(r.state || "").trim().toUpperCase();
    if (!st) return;
    lookup[st] = {
      region: String(r.region || lookup[st]?.region || "").trim(),
      climate_tag: String(r.climate_tag || r.climate_type || lookup[st]?.climate_tag || "Moderate").trim()
    };
  });
  return lookup;
}

function inferMajorGroup(majorName, explicitCategory = "") {
  const cat = String(explicitCategory || "").trim();
  if (cat) return cat;

  const lower = String(majorName || "").toLowerCase();
  for (const [group, keywords] of Object.entries(DISCIPLINE_GROUPS)) {
    if (keywords.some(kw => lower.includes(kw))) {
      return group;
    }
  }
  return "Other Majors & Interdisciplinary";
}

function parseRankingNumber(rankingStr) {
  const raw = String(rankingStr || "").trim();
  if (!raw) return Number.POSITIVE_INFINITY;

  const match = raw.match(/(?:#|rank\s*|top\s*)?(\d+)/i);
  if (!match) return Number.POSITIVE_INFINITY;

  const num = Number(match[1]);
  return Number.isFinite(num) && num > 0 ? num : Number.POSITIVE_INFINITY;
}

function compareRankings(a, b) {
  const numA = parseRankingNumber(a);
  const numB = parseRankingNumber(b);

  if (numA !== Number.POSITIVE_INFINITY && numB !== Number.POSITIVE_INFINITY) {
    if (numA !== numB) return numA - numB;
  } else if (numA !== Number.POSITIVE_INFINITY) {
    return -1;
  } else if (numB !== Number.POSITIVE_INFINITY) {
    return 1;
  }

  return String(a).localeCompare(String(b));
}

async function init() {
  const resultsEl = document.getElementById("results");
  let collegesRows, majorsRows, climateRows;

  try {
    if (resultsEl) {
      resultsEl.innerHTML = '<p class="no-results">Loading datasets...</p>';
    }
    const bust = `?t=${Date.now()}`;
    const [cRes, mRes, clRes] = await Promise.all([
      fetch("data/colleges.csv" + bust),
      fetch("data/majors.csv" + bust),
      fetch("data/region_climate.csv" + bust)
    ]);

    if (!cRes.ok || !mRes.ok || !clRes.ok) {
      throw new Error("CSV fetch failed");
    }

    const [cText, mText, clText] = await Promise.all([
      cRes.text(),
      mRes.text(),
      clRes.text()
    ]);

    collegesRows = parseCSV(cText);
    majorsRows = parseCSV(mText);
    climateRows = parseCSV(clText);
  } catch (err) {
    console.warn("Using embedded fallback dataset:", err);
    collegesRows = FALLBACK_COLLEGES;
    majorsRows = FALLBACK_MAJORS;
    climateRows = FALLBACK_CLIMATE;
  }

  const majorsByCollege = new Map();
  const majorCategoryMap = new Map();

  majorsRows.forEach(m => {
    const id = String(m.college_id || m.id || "").trim();
    const majorName = String(m.major || m.major_name || "").trim();
    const categoryName = String(m.category || m.discipline || m.group || "").trim();
    if (!id || !majorName) return;

    if (categoryName && !majorCategoryMap.has(majorName)) {
      majorCategoryMap.set(majorName, categoryName);
    }

    if (!majorsByCollege.has(id)) majorsByCollege.set(id, []);
    const list = majorsByCollege.get(id);
    if (!list.includes(majorName)) list.push(majorName);
  });

  const climateLookup = buildClimateLookup(climateRows);

  allColleges = collegesRows.map(col => {
    const id = String(col.college_id || col.id || "").trim();
    const stateCode = String(col.state || "").trim().toUpperCase();
    const stateClimate = climateLookup[stateCode] || {};

    const region = String(col.region || stateClimate.region || "").trim();
    const climate = String(col.climate_tag || col.climate || stateClimate.climate_tag || "Moderate").trim();
    const rawTuition = String(col.tuition_annual || col.tuition_out_state || col.tuition || "").replace(/[^0-9.]/g, "");
    const tuitionNum = Number(rawTuition);
    const rigor = String(col.course_rigor || col.academic_rigor || "").trim();

    return {
      name: String(col.name || col.college_name || "Unnamed College").trim(),
      city: String(col.city || "").trim(),
      state: stateCode,
      location: [col.city, stateCode].filter(Boolean).join(", ") || "Unknown",
      region,
      climate,
      size: String(col.size || "").trim(),
      ranking_tier: String(col.ranking_tier || "").trim(),
      campus_life: String(col.campus_life || "").trim(),
      academic_rigor: rigor,
      tuition_annual: Number.isFinite(tuitionNum) && tuitionNum > 0 ? tuitionNum : 0,
      majors: majorsByCollege.get(id) || []
    };
  });

  populateDropdowns(majorCategoryMap);
  applyFilters();
  setupEventListeners();
}

function populateDropdowns(majorCategoryMap = new Map()) {
  populateSelect("region-filter", allColleges.map(c => c.region));
  populateSelect("climate-filter", allColleges.map(c => c.climate));
  populateGroupedMajorSelect("major-filter", allColleges.flatMap(c => c.majors), majorCategoryMap);
  populateSelect("size-filter", allColleges.map(c => c.size));
  populateRankingSelect("ranking-filter", allColleges.map(c => c.ranking_tier));
  populateSelect("campus-life-filter", allColleges.map(c => c.campus_life));
  populateSelect("rigor-filter", allColleges.map(c => c.academic_rigor));
}

function populateSelect(id, values) {
  const select = document.getElementById(id);
  if (!select) return;

  const firstOption = select.options[0];
  select.innerHTML = "";
  if (firstOption) select.appendChild(firstOption);

  [...new Set(values.filter(Boolean))]
    .sort((a, b) => a.localeCompare(b))
    .forEach(val => {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = val;
      select.appendChild(opt);
    });
}

function populateGroupedMajorSelect(id, majors, majorCategoryMap) {
  const select = document.getElementById(id);
  if (!select) return;

  const firstOption = select.options[0];
  select.innerHTML = "";
  if (firstOption) select.appendChild(firstOption);

  const uniqueMajors = [...new Set(majors.filter(Boolean))];
  const grouped = new Map();

  uniqueMajors.forEach(major => {
    const groupName = inferMajorGroup(major, majorCategoryMap.get(major));
    if (!grouped.has(groupName)) grouped.set(groupName, []);
    grouped.get(groupName).push(major);
  });

  const sortedGroups = [...grouped.keys()].sort((a, b) => {
    if (a === "Other Majors & Interdisciplinary") return 1;
    if (b === "Other Majors & Interdisciplinary") return -1;
    return a.localeCompare(b);
  });

  sortedGroups.forEach(groupName => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = groupName;

    grouped.get(groupName)
      .sort((a, b) => a.localeCompare(b))
      .forEach(major => {
        const opt = document.createElement("option");
        opt.value = major;
        opt.textContent = major;
        optgroup.appendChild(opt);
      });

    select.appendChild(optgroup);
  });
}

function populateRankingSelect(id, values) {
  const select = document.getElementById(id);
  if (!select) return;

  const firstOption = select.options[0];
  select.innerHTML = "";
  if (firstOption) select.appendChild(firstOption);

  [...new Set(values.filter(Boolean))]
    .sort(compareRankings)
    .forEach(val => {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = val;
      select.appendChild(opt);
    });
}

function getValueSafe(id) {
  const el = document.getElementById(id);
  return el ? el.value : "";
}

function setupEventListeners() {
  const ids = [
    "search-input",
    "region-filter",
    "climate-filter",
    "major-filter",
    "size-filter",
    "ranking-filter",
    "campus-life-filter",
    "rigor-filter"
  ];

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", applyFilters);
      el.addEventListener("change", applyFilters);
    }
  });

  const resetBtn = document.getElementById("reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
      applyFilters();
    });
  }
}

function applyFilters() {
  const rawQuery = getValueSafe("search-input").trim();
  const clues = extractQueryClues(rawQuery);
  const leftoverQuery = stripMatchedClues(rawQuery);

  const selRegion = getValueSafe("region-filter") || clues.region || "";
  const selClimate = getValueSafe("climate-filter") || clues.climate || "";
  const selMajor = getValueSafe("major-filter");
  const selSize = getValueSafe("size-filter") || clues.size || "";
  const selRanking = getValueSafe("ranking-filter");
  const selCampus = getValueSafe("campus-life-filter") || clues.campusLife || "";
  const selRigor = getValueSafe("rigor-filter") || clues.rigor || "";
  const maxTuition = clues.maxTuition;

  const filtered = allColleges.filter(col => {
    if (selRegion && col.region.toLowerCase() !== selRegion.toLowerCase()) return false;
    if (selClimate && col.climate.toLowerCase() !== selClimate.toLowerCase()) return false;
    if (selSize && col.size.toLowerCase() !== selSize.toLowerCase()) return false;
    if (selRanking && col.ranking_tier.toLowerCase() !== selRanking.toLowerCase()) return false;
    if (selCampus && col.campus_life.toLowerCase() !== selCampus.toLowerCase()) return false;
    if (selRigor && col.academic_rigor.toLowerCase() !== selRigor.toLowerCase()) return false;
    if (selMajor && !col.majors.includes(selMajor)) return false;

    if (maxTuition !== null && col.tuition_annual > 0 && col.tuition_annual > maxTuition) {
      return false;
    }

    if (leftoverQuery) {
      const haystack = [
        col.name,
        col.location,
        col.region,
        col.climate,
        col.size,
        col.ranking_tier,
        col.campus_life,
        col.academic_rigor,
        col.majors.join(" ")
      ].join(" ").toLowerCase();

      if (!haystack.includes(leftoverQuery)) return false;
    }

    return true;
  });

  filtered.sort((a, b) => {
    const rankDiff = compareRankings(a.ranking_tier, b.ranking_tier);
    if (rankDiff !== 0) return rankDiff;
    return a.name.localeCompare(b.name);
  });

  renderColleges(filtered);
}

function escapeHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderColleges(colleges) {
  const container = document.getElementById("results");
  if (!container) return;
  container.innerHTML = "";

  if (!colleges.length) {
    container.innerHTML = '<p class="no-results">No colleges match your filter selections.</p>';
    return;
  }

  colleges.forEach(col => {
    const card = document.createElement("article");
    card.className = "college-card";

    const tuitionText = col.tuition_annual > 0
      ? `$${col.tuition_annual.toLocaleString()}/yr`
      : "N/A";

    const majorsHTML = col.majors.length
      ? col.majors.map(m => `<span class="major-tag">${escapeHTML(m)}</span>`).join("")
      : `<span class="major-tag">Majors listed in dataset</span>`;

    card.innerHTML = `
      <h2>${escapeHTML(col.name)}</h2>
      <div class="location">${escapeHTML(col.location)}</div>
      <div class="tuition">Annual Tuition: ${escapeHTML(tuitionText)}</div>
      <div class="details">
        <span><strong>Size:</strong> ${escapeHTML(col.size || "N/A")}</span>
        <span><strong>Climate:</strong> ${escapeHTML(col.climate || "N/A")}</span>
        <span><strong>Ranking:</strong> ${escapeHTML(col.ranking_tier || "N/A")}</span>
        <span><strong>Campus Life:</strong> ${escapeHTML(col.campus_life || "N/A")}</span>
        <span><strong>Rigor:</strong> ${escapeHTML(col.academic_rigor || "N/A")}</span>
      </div>
      <div class="majors-tags">${majorsHTML}</div>
    `;

    container.appendChild(card);
  });
}

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

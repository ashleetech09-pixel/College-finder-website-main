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
    "course_rigor": "Very High",
    "admission_rate": 4.6
  },
  {
    "college_id": 2,
    "name": "Princeton University",
    "city": "Princeton",
    "state": "NJ",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 5600,
    "url": "https://www.princeton.edu",
    "tuition_annual": 62400,
    "ranking_tier": "Top 10",
    "campus_life": "Quiet & Tight-Knit",
    "course_rigor": "Very High",
    "admission_rate": 4.4
  },
  {
    "college_id": 3,
    "name": "Harvard University",
    "city": "Cambridge",
    "state": "MA",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 7100,
    "url": "https://www.harvard.edu",
    "tuition_annual": 61676,
    "ranking_tier": "Top 10",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High",
    "admission_rate": 3.7
  },
  {
    "college_id": 4,
    "name": "Stanford University",
    "city": "Stanford",
    "state": "CA",
    "region": "West",
    "size": "Medium",
    "enrollment": 7800,
    "url": "https://www.stanford.edu",
    "tuition_annual": 65127,
    "ranking_tier": "Top 10",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High",
    "admission_rate": 3.8
  },
  {
    "college_id": 5,
    "name": "Yale University",
    "city": "New Haven",
    "state": "CT",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 6800,
    "url": "https://www.yale.edu",
    "tuition_annual": 67250,
    "ranking_tier": "Top 10",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High",
    "admission_rate": 4.5
  },
  {
    "college_id": 6,
    "name": "California Institute of Technology",
    "city": "Pasadena",
    "state": "CA",
    "region": "West",
    "size": "Small",
    "enrollment": 1000,
    "url": "https://www.caltech.edu",
    "tuition_annual": 65898,
    "ranking_tier": "Top 10",
    "campus_life": "Quiet & Tight-Knit",
    "course_rigor": "Very High",
    "admission_rate": 3.8
  },
  {
    "college_id": 7,
    "name": "University of Chicago",
    "city": "Chicago",
    "state": "IL",
    "region": "Midwest",
    "size": "Medium",
    "enrollment": 7600,
    "url": "https://www.uchicago.edu",
    "tuition_annual": 67446,
    "ranking_tier": "Top 10",
    "campus_life": "City-Integrated",
    "course_rigor": "Very High",
    "admission_rate": 4.5
  },
  {
    "college_id": 8,
    "name": "Duke University",
    "city": "Durham",
    "state": "NC",
    "region": "Southeast",
    "size": "Medium",
    "enrollment": 6600,
    "url": "https://www.duke.edu",
    "tuition_annual": 66325,
    "ranking_tier": "Top 10",
    "campus_life": "Greek & Athletics",
    "course_rigor": "Very High",
    "admission_rate": 4.7
  },
  {
    "college_id": 9,
    "name": "Johns Hopkins University",
    "city": "Baltimore",
    "state": "MD",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 6100,
    "url": "https://www.jhu.edu",
    "tuition_annual": 64730,
    "ranking_tier": "Top 10",
    "campus_life": "City-Integrated",
    "course_rigor": "Very High",
    "admission_rate": 6.1
  },
  {
    "college_id": 10,
    "name": "Northwestern University",
    "city": "Evanston",
    "state": "IL",
    "region": "Midwest",
    "size": "Medium",
    "enrollment": 8800,
    "url": "https://www.northwestern.edu",
    "tuition_annual": 67230,
    "ranking_tier": "Top 10",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High",
    "admission_rate": 7.5
  },
  {
    "college_id": 11,
    "name": "University of Pennsylvania",
    "city": "Philadelphia",
    "state": "PA",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 10000,
    "url": "https://www.upenn.edu",
    "tuition_annual": 68686,
    "ranking_tier": "Top 10",
    "campus_life": "City-Integrated",
    "course_rigor": "Very High",
    "admission_rate": 5.8
  },
  {
    "college_id": 12,
    "name": "Cornell University",
    "city": "Ithaca",
    "state": "NY",
    "region": "Northeast",
    "size": "Large",
    "enrollment": 16000,
    "url": "https://www.cornell.edu",
    "tuition_annual": 68380,
    "ranking_tier": "Top 25",
    "campus_life": "Greek & Athletics",
    "course_rigor": "Very High",
    "admission_rate": 9.2
  },
  {
    "college_id": 13,
    "name": "Brown University",
    "city": "Providence",
    "state": "RI",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 7700,
    "url": "https://www.brown.edu",
    "tuition_annual": 68612,
    "ranking_tier": "Top 25",
    "campus_life": "Vibrant & Active",
    "course_rigor": "High",
    "admission_rate": 5.6
  },
  {
    "college_id": 14,
    "name": "Dartmouth College",
    "city": "Hanover",
    "state": "NH",
    "region": "Northeast",
    "size": "Small",
    "enrollment": 4500,
    "url": "https://home.dartmouth.edu",
    "tuition_annual": 68019,
    "ranking_tier": "Top 25",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 5.8
  },
  {
    "college_id": 15,
    "name": "Columbia University",
    "city": "New York",
    "state": "NY",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 9000,
    "url": "https://www.columbia.edu",
    "tuition_annual": 71170,
    "ranking_tier": "Top 25",
    "campus_life": "City-Integrated",
    "course_rigor": "Very High",
    "admission_rate": 4.2
  },
  {
    "college_id": 16,
    "name": "University of California Berkeley",
    "city": "Berkeley",
    "state": "CA",
    "region": "West",
    "size": "Large",
    "enrollment": 33000,
    "url": "https://www.berkeley.edu",
    "tuition_annual": 16832,
    "ranking_tier": "Top 25",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High",
    "admission_rate": 10.5
  },
  {
    "college_id": 17,
    "name": "Rice University",
    "city": "Houston",
    "state": "TX",
    "region": "Southwest",
    "size": "Small",
    "enrollment": 4500,
    "url": "https://www.rice.edu",
    "tuition_annual": 60709,
    "ranking_tier": "Top 25",
    "campus_life": "Quiet & Tight-Knit",
    "course_rigor": "Very High",
    "admission_rate": 8.0
  },
  {
    "college_id": 18,
    "name": "University of California Los Angeles",
    "city": "Los Angeles",
    "state": "CA",
    "region": "West",
    "size": "Large",
    "enrollment": 33000,
    "url": "https://www.ucla.edu",
    "tuition_annual": 15154,
    "ranking_tier": "Top 25",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High",
    "admission_rate": 10.8
  },
  {
    "college_id": 19,
    "name": "Vanderbilt University",
    "city": "Nashville",
    "state": "TN",
    "region": "Southeast",
    "size": "Medium",
    "enrollment": 7200,
    "url": "https://www.vanderbilt.edu",
    "tuition_annual": 67498,
    "ranking_tier": "Top 25",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 4.6
  },
  {
    "college_id": 20,
    "name": "Carnegie Mellon University",
    "city": "Pittsburgh",
    "state": "PA",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 7500,
    "url": "https://www.cmu.edu",
    "tuition_annual": 65636,
    "ranking_tier": "Top 25",
    "campus_life": "City-Integrated",
    "course_rigor": "Very High",
    "admission_rate": 12.3
  },
  {
    "college_id": 21,
    "name": "University of Michigan Ann Arbor",
    "city": "Ann Arbor",
    "state": "MI",
    "region": "Midwest",
    "size": "Large",
    "enrollment": 33700,
    "url": "https://umich.edu",
    "tuition_annual": 18346,
    "ranking_tier": "Top 25",
    "campus_life": "Greek & Athletics",
    "course_rigor": "Very High",
    "admission_rate": 16.1
  },
  {
    "college_id": 22,
    "name": "University of Notre Dame",
    "city": "Notre Dame",
    "state": "IN",
    "region": "Midwest",
    "size": "Medium",
    "enrollment": 8900,
    "url": "https://www.nd.edu",
    "tuition_annual": 65025,
    "ranking_tier": "Top 25",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 11.3
  },
  {
    "college_id": 23,
    "name": "Washington University in St. Louis",
    "city": "St. Louis",
    "state": "MO",
    "region": "Midwest",
    "size": "Medium",
    "enrollment": 8200,
    "url": "https://wustl.edu",
    "tuition_annual": 65790,
    "ranking_tier": "Top 25",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High",
    "admission_rate": 12.2
  },
  {
    "college_id": 24,
    "name": "Emory University",
    "city": "Atlanta",
    "state": "GA",
    "region": "Southeast",
    "size": "Medium",
    "enrollment": 7300,
    "url": "https://www.emory.edu",
    "tuition_annual": 64280,
    "ranking_tier": "Top 25",
    "campus_life": "Vibrant & Active",
    "course_rigor": "High",
    "admission_rate": 9.0
  },
  {
    "college_id": 25,
    "name": "Georgetown University",
    "city": "Washington",
    "state": "DC",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 7900,
    "url": "https://www.georgetown.edu",
    "tuition_annual": 68016,
    "ranking_tier": "Top 25",
    "campus_life": "City-Integrated",
    "course_rigor": "High",
    "admission_rate": 13.5
  },
  {
    "college_id": 26,
    "name": "University of North Carolina at Chapel Hill",
    "city": "Chapel Hill",
    "state": "NC",
    "region": "Southeast",
    "size": "Large",
    "enrollment": 20700,
    "url": "https://www.unc.edu",
    "tuition_annual": 9020,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 16.7
  },
  {
    "college_id": 27,
    "name": "University of Virginia",
    "city": "Charlottesville",
    "state": "VA",
    "region": "Southeast",
    "size": "Large",
    "enrollment": 17600,
    "url": "https://www.virginia.edu",
    "tuition_annual": 22323,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 16.9
  },
  {
    "college_id": 28,
    "name": "University of Southern California",
    "city": "Los Angeles",
    "state": "CA",
    "region": "West",
    "size": "Large",
    "enrollment": 21000,
    "url": "https://www.usc.edu",
    "tuition_annual": 71647,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 12.6
  },
  {
    "college_id": 29,
    "name": "University of California San Diego",
    "city": "La Jolla",
    "state": "CA",
    "region": "West",
    "size": "Large",
    "enrollment": 34900,
    "url": "https://ucsd.edu",
    "tuition_annual": 16815,
    "ranking_tier": "Top 50",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High",
    "admission_rate": 24.7
  },
  {
    "college_id": 30,
    "name": "University of Florida",
    "city": "Gainesville",
    "state": "FL",
    "region": "Southeast",
    "size": "Large",
    "enrollment": 35600,
    "url": "https://www.ufl.edu",
    "tuition_annual": 6381,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 24.0
  },
  {
    "college_id": 31,
    "name": "University of Texas at Austin",
    "city": "Austin",
    "state": "TX",
    "region": "Southwest",
    "size": "Large",
    "enrollment": 42800,
    "url": "https://www.utexas.edu",
    "tuition_annual": 11678,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "Very High",
    "admission_rate": 22.2
  },
  {
    "college_id": 32,
    "name": "Georgia Institute of Technology",
    "city": "Atlanta",
    "state": "GA",
    "region": "Southeast",
    "size": "Large",
    "enrollment": 19500,
    "url": "https://www.gatech.edu",
    "tuition_annual": 12852,
    "ranking_tier": "Top 50",
    "campus_life": "City-Integrated",
    "course_rigor": "Very High",
    "admission_rate": 12.8
  },
  {
    "college_id": 33,
    "name": "New York University",
    "city": "New York",
    "state": "NY",
    "region": "Northeast",
    "size": "Large",
    "enrollment": 29700,
    "url": "https://www.nyu.edu",
    "tuition_annual": 62796,
    "ranking_tier": "Top 50",
    "campus_life": "City-Integrated",
    "course_rigor": "High",
    "admission_rate": 9.1
  },
  {
    "college_id": 34,
    "name": "University of California Davis",
    "city": "Davis",
    "state": "CA",
    "region": "West",
    "size": "Large",
    "enrollment": 31700,
    "url": "https://www.ucdavis.edu",
    "tuition_annual": 15804,
    "ranking_tier": "Top 50",
    "campus_life": "Quiet & Tight-Knit",
    "course_rigor": "High",
    "admission_rate": 41.9
  },
  {
    "college_id": 35,
    "name": "University of California Irvine",
    "city": "Irvine",
    "state": "CA",
    "region": "West",
    "size": "Large",
    "enrollment": 29500,
    "url": "https://uci.edu",
    "tuition_annual": 14737,
    "ranking_tier": "Top 50",
    "campus_life": "Vibrant & Active",
    "course_rigor": "High",
    "admission_rate": 25.8
  },
  {
    "college_id": 36,
    "name": "Boston College",
    "city": "Chestnut Hill",
    "state": "MA",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 9600,
    "url": "https://www.bc.edu",
    "tuition_annual": 70702,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 14.0
  },
  {
    "college_id": 37,
    "name": "Tufts University",
    "city": "Medford",
    "state": "MA",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 6800,
    "url": "https://www.tufts.edu",
    "tuition_annual": 70704,
    "ranking_tier": "Top 50",
    "campus_life": "Vibrant & Active",
    "course_rigor": "Very High",
    "admission_rate": 10.1
  },
  {
    "college_id": 38,
    "name": "University of Illinois Urbana-Champaign",
    "city": "Champaign",
    "state": "IL",
    "region": "Midwest",
    "size": "Large",
    "enrollment": 36200,
    "url": "https://illinois.edu",
    "tuition_annual": 17634,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "Very High",
    "admission_rate": 38.1
  },
  {
    "college_id": 39,
    "name": "University of Wisconsin-Madison",
    "city": "Madison",
    "state": "WI",
    "region": "Midwest",
    "size": "Large",
    "enrollment": 36900,
    "url": "https://www.wisc.edu",
    "tuition_annual": 11606,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 43.3
  },
  {
    "college_id": 40,
    "name": "University of California Santa Barbara",
    "city": "Santa Barbara",
    "state": "CA",
    "region": "West",
    "size": "Large",
    "enrollment": 23400,
    "url": "https://www.ucsb.edu",
    "tuition_annual": 15385,
    "ranking_tier": "Top 50",
    "campus_life": "Vibrant & Active",
    "course_rigor": "High",
    "admission_rate": 27.9
  },
  {
    "college_id": 41,
    "name": "Ohio State University",
    "city": "Columbus",
    "state": "OH",
    "region": "Midwest",
    "size": "Large",
    "enrollment": 46000,
    "url": "https://www.osu.edu",
    "tuition_annual": 13244,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 51.0
  },
  {
    "college_id": 42,
    "name": "Boston University",
    "city": "Boston",
    "state": "MA",
    "region": "Northeast",
    "size": "Large",
    "enrollment": 18500,
    "url": "https://www.bu.edu",
    "tuition_annual": 68102,
    "ranking_tier": "Top 50",
    "campus_life": "City-Integrated",
    "course_rigor": "High",
    "admission_rate": 13.0
  },
  {
    "college_id": 43,
    "name": "Rutgers University-New Brunswick",
    "city": "New Brunswick",
    "state": "NJ",
    "region": "Northeast",
    "size": "Large",
    "enrollment": 36300,
    "url": "https://www.rutgers.edu",
    "tuition_annual": 17239,
    "ranking_tier": "Top 50",
    "campus_life": "Vibrant & Active",
    "course_rigor": "High",
    "admission_rate": 65.0
  },
  {
    "college_id": 44,
    "name": "University of Maryland College Park",
    "city": "College Park",
    "state": "MD",
    "region": "Northeast",
    "size": "Large",
    "enrollment": 30700,
    "url": "https://www.umd.edu",
    "tuition_annual": 11809,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 44.8
  },
  {
    "college_id": 45,
    "name": "University of Washington",
    "city": "Seattle",
    "state": "WA",
    "region": "West",
    "size": "Large",
    "enrollment": 39000,
    "url": "https://www.washington.edu",
    "tuition_annual": 12973,
    "ranking_tier": "Top 50",
    "campus_life": "City-Integrated",
    "course_rigor": "Very High",
    "admission_rate": 39.0
  },
  {
    "college_id": 46,
    "name": "Northeastern University",
    "city": "Boston",
    "state": "MA",
    "region": "Northeast",
    "size": "Large",
    "enrollment": 16000,
    "url": "https://www.northeastern.edu",
    "tuition_annual": 66162,
    "ranking_tier": "Top 50",
    "campus_life": "City-Integrated",
    "course_rigor": "High",
    "admission_rate": 5.6
  },
  {
    "college_id": 47,
    "name": "Purdue University",
    "city": "West Lafayette",
    "state": "IN",
    "region": "Midwest",
    "size": "Large",
    "enrollment": 39100,
    "url": "https://www.purdue.edu",
    "tuition_annual": 9992,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "Very High",
    "admission_rate": 53.3
  },
  {
    "college_id": 48,
    "name": "University of Rochester",
    "city": "Rochester",
    "state": "NY",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 6800,
    "url": "https://www.rochester.edu",
    "tuition_annual": 66670,
    "ranking_tier": "Top 50",
    "campus_life": "Quiet & Tight-Knit",
    "course_rigor": "High",
    "admission_rate": 35.9
  },
  {
    "college_id": 49,
    "name": "Lehigh University",
    "city": "Bethlehem",
    "state": "PA",
    "region": "Northeast",
    "size": "Medium",
    "enrollment": 5800,
    "url": "https://www1.lehigh.edu",
    "tuition_annual": 64980,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 29.0
  },
  {
    "college_id": 50,
    "name": "University of Georgia",
    "city": "Athens",
    "state": "GA",
    "region": "Southeast",
    "size": "Large",
    "enrollment": 31500,
    "url": "https://www.uga.edu",
    "tuition_annual": 11440,
    "ranking_tier": "Top 50",
    "campus_life": "Greek & Athletics",
    "course_rigor": "High",
    "admission_rate": 37.2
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
  },
  {
    "college_id": 13,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 13,
    "discipline_category": "",
    "major": "Applied Mathematics"
  },
  {
    "college_id": 13,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 13,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 13,
    "discipline_category": "",
    "major": "Engineering"
  },
  {
    "college_id": 13,
    "discipline_category": "",
    "major": "History"
  },
  {
    "college_id": 13,
    "discipline_category": "",
    "major": "Neuroscience"
  },
  {
    "college_id": 14,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 14,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 14,
    "discipline_category": "",
    "major": "Engineering"
  },
  {
    "college_id": 14,
    "discipline_category": "",
    "major": "Government"
  },
  {
    "college_id": 14,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 14,
    "discipline_category": "",
    "major": "Mathematics"
  },
  {
    "college_id": 14,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 15,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 15,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 15,
    "discipline_category": "",
    "major": "Political Science"
  },
  {
    "college_id": 15,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 15,
    "discipline_category": "",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 15,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 15,
    "discipline_category": "",
    "major": "History"
  },
  {
    "college_id": 16,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 16,
    "discipline_category": "",
    "major": "Electrical Engineering and Computer Sciences"
  },
  {
    "college_id": 16,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 16,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 16,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 16,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 16,
    "discipline_category": "",
    "major": "Business Administration"
  },
  {
    "college_id": 17,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 17,
    "discipline_category": "",
    "major": "Bioengineering"
  },
  {
    "college_id": 17,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 17,
    "discipline_category": "",
    "major": "Chemical Engineering"
  },
  {
    "college_id": 17,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 17,
    "discipline_category": "",
    "major": "Physics"
  },
  {
    "college_id": 17,
    "discipline_category": "",
    "major": "Architecture"
  },
  {
    "college_id": 18,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 18,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 18,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 18,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 18,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 18,
    "discipline_category": "",
    "major": "Political Science"
  },
  {
    "college_id": 18,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 19,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 19,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 19,
    "discipline_category": "",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 19,
    "discipline_category": "",
    "major": "Neuroscience"
  },
  {
    "college_id": 19,
    "discipline_category": "",
    "major": "Political Science"
  },
  {
    "college_id": 19,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 19,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 20,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 20,
    "discipline_category": "",
    "major": "Artificial Intelligence"
  },
  {
    "college_id": 20,
    "discipline_category": "",
    "major": "Robotics"
  },
  {
    "college_id": 20,
    "discipline_category": "",
    "major": "Electrical and Computer Engineering"
  },
  {
    "college_id": 20,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 20,
    "discipline_category": "",
    "major": "Information Systems"
  },
  {
    "college_id": 20,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 21,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 21,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 21,
    "discipline_category": "",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 21,
    "discipline_category": "",
    "major": "Business Administration"
  },
  {
    "college_id": 21,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 21,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 21,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 22,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 22,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 22,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 22,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 22,
    "discipline_category": "",
    "major": "Political Science"
  },
  {
    "college_id": 22,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 22,
    "discipline_category": "",
    "major": "Accounting"
  },
  {
    "college_id": 23,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 23,
    "discipline_category": "",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 23,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 23,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 23,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 23,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 23,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 24,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 24,
    "discipline_category": "",
    "major": "Nursing"
  },
  {
    "college_id": 24,
    "discipline_category": "",
    "major": "Business Administration"
  },
  {
    "college_id": 24,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 24,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 24,
    "discipline_category": "",
    "major": "Neuroscience"
  },
  {
    "college_id": 24,
    "discipline_category": "",
    "major": "Chemistry"
  },
  {
    "college_id": 25,
    "discipline_category": "",
    "major": "International Relations"
  },
  {
    "college_id": 25,
    "discipline_category": "",
    "major": "Political Science"
  },
  {
    "college_id": 25,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 25,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 25,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 25,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 25,
    "discipline_category": "",
    "major": "Public Policy"
  },
  {
    "college_id": 26,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 26,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 26,
    "discipline_category": "",
    "major": "Business Administration"
  },
  {
    "college_id": 26,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 26,
    "discipline_category": "",
    "major": "Political Science"
  },
  {
    "college_id": 26,
    "discipline_category": "",
    "major": "Public Health"
  },
  {
    "college_id": 26,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 27,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 27,
    "discipline_category": "",
    "major": "Commerce"
  },
  {
    "college_id": 27,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 27,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 27,
    "discipline_category": "",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 27,
    "discipline_category": "",
    "major": "Political Science"
  },
  {
    "college_id": 27,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 28,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 28,
    "discipline_category": "",
    "major": "Business Administration"
  },
  {
    "college_id": 28,
    "discipline_category": "",
    "major": "Electrical and Computer Engineering"
  },
  {
    "college_id": 28,
    "discipline_category": "",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 28,
    "discipline_category": "",
    "major": "Communications"
  },
  {
    "college_id": 28,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 28,
    "discipline_category": "",
    "major": "Film and Television"
  },
  {
    "college_id": 29,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 29,
    "discipline_category": "",
    "major": "Bioengineering"
  },
  {
    "college_id": 29,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 29,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 29,
    "discipline_category": "",
    "major": "Cognitive Science"
  },
  {
    "college_id": 29,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 29,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 30,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 30,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 30,
    "discipline_category": "",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 30,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 30,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 30,
    "discipline_category": "",
    "major": "Health Sciences"
  },
  {
    "college_id": 30,
    "discipline_category": "",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 31,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 31,
    "discipline_category": "",
    "major": "Electrical and Computer Engineering"
  },
  {
    "college_id": 31,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 31,
    "discipline_category": "",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 31,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 31,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 31,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 32,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 32,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 32,
    "discipline_category": "",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 32,
    "discipline_category": "",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 32,
    "discipline_category": "",
    "major": "Industrial Engineering"
  },
  {
    "college_id": 32,
    "discipline_category": "",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 32,
    "discipline_category": "",
    "major": "Cybersecurity"
  },
  {
    "college_id": 33,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 33,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 33,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 33,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 33,
    "discipline_category": "",
    "major": "Mathematics"
  },
  {
    "college_id": 33,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 33,
    "discipline_category": "",
    "major": "Film and Television"
  },
  {
    "college_id": 34,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 34,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 34,
    "discipline_category": "",
    "major": "Environmental Science"
  },
  {
    "college_id": 34,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 34,
    "discipline_category": "",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 34,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 34,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 35,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 35,
    "discipline_category": "",
    "major": "Software Engineering"
  },
  {
    "college_id": 35,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 35,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 35,
    "discipline_category": "",
    "major": "Business Administration"
  },
  {
    "college_id": 35,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 35,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 36,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 36,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 36,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 36,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 36,
    "discipline_category": "",
    "major": "Nursing"
  },
  {
    "college_id": 36,
    "discipline_category": "",
    "major": "Political Science"
  },
  {
    "college_id": 36,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 37,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 37,
    "discipline_category": "",
    "major": "International Relations"
  },
  {
    "college_id": 37,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 37,
    "discipline_category": "",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 37,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 37,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 37,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 38,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 38,
    "discipline_category": "",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 38,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 38,
    "discipline_category": "",
    "major": "Civil Engineering"
  },
  {
    "college_id": 38,
    "discipline_category": "",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 38,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 38,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 39,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 39,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 39,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 39,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 39,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 39,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 39,
    "discipline_category": "",
    "major": "Industrial Engineering"
  },
  {
    "college_id": 40,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 40,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 40,
    "discipline_category": "",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 40,
    "discipline_category": "",
    "major": "Physics"
  },
  {
    "college_id": 40,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 40,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 40,
    "discipline_category": "",
    "major": "Environmental Science"
  },
  {
    "college_id": 41,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 41,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 41,
    "discipline_category": "",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 41,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 41,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 41,
    "discipline_category": "",
    "major": "Nursing"
  },
  {
    "college_id": 41,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 42,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 42,
    "discipline_category": "",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 42,
    "discipline_category": "",
    "major": "Business Administration"
  },
  {
    "college_id": 42,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 42,
    "discipline_category": "",
    "major": "Communications"
  },
  {
    "college_id": 42,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 42,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 43,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 43,
    "discipline_category": "",
    "major": "Electrical and Computer Engineering"
  },
  {
    "college_id": 43,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 43,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 43,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 43,
    "discipline_category": "",
    "major": "Pharmacy"
  },
  {
    "college_id": 43,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 44,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 44,
    "discipline_category": "",
    "major": "Cybersecurity"
  },
  {
    "college_id": 44,
    "discipline_category": "",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 44,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 44,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 44,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 44,
    "discipline_category": "",
    "major": "Information Systems"
  },
  {
    "college_id": 45,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 45,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 45,
    "discipline_category": "",
    "major": "Bioengineering"
  },
  {
    "college_id": 45,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 45,
    "discipline_category": "",
    "major": "Business Administration"
  },
  {
    "college_id": 45,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 45,
    "discipline_category": "",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 46,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 46,
    "discipline_category": "",
    "major": "Cybersecurity"
  },
  {
    "college_id": 46,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 46,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 46,
    "discipline_category": "",
    "major": "Business Administration"
  },
  {
    "college_id": 46,
    "discipline_category": "",
    "major": "Bioengineering"
  },
  {
    "college_id": 46,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 47,
    "discipline_category": "",
    "major": "Aerospace Engineering"
  },
  {
    "college_id": 47,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 47,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 47,
    "discipline_category": "",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 47,
    "discipline_category": "",
    "major": "Industrial Engineering"
  },
  {
    "college_id": 47,
    "discipline_category": "",
    "major": "Civil Engineering"
  },
  {
    "college_id": 47,
    "discipline_category": "",
    "major": "Data Science"
  },
  {
    "college_id": 48,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 48,
    "discipline_category": "",
    "major": "Optical Engineering"
  },
  {
    "college_id": 48,
    "discipline_category": "",
    "major": "Biomedical Engineering"
  },
  {
    "college_id": 48,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 48,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 48,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 48,
    "discipline_category": "",
    "major": "Music"
  },
  {
    "college_id": 49,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 49,
    "discipline_category": "",
    "major": "Industrial Engineering"
  },
  {
    "college_id": 49,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 49,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 49,
    "discipline_category": "",
    "major": "Civil Engineering"
  },
  {
    "college_id": 49,
    "discipline_category": "",
    "major": "Electrical Engineering"
  },
  {
    "college_id": 49,
    "discipline_category": "",
    "major": "Economics"
  },
  {
    "college_id": 50,
    "discipline_category": "",
    "major": "Finance"
  },
  {
    "college_id": 50,
    "discipline_category": "",
    "major": "Biology"
  },
  {
    "college_id": 50,
    "discipline_category": "",
    "major": "Computer Science"
  },
  {
    "college_id": 50,
    "discipline_category": "",
    "major": "Risk Management"
  },
  {
    "college_id": 50,
    "discipline_category": "",
    "major": "Psychology"
  },
  {
    "college_id": 50,
    "discipline_category": "",
    "major": "Mechanical Engineering"
  },
  {
    "college_id": 50,
    "discipline_category": "",
    "major": "Political Science"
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

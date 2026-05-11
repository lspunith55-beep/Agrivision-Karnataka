// ======================================================
// AGRIVISION KARNATAKA - INTELLIGENCE DATABASE
// ======================================================

// ======================================================
// KARNATAKA DISTRICTS
// ======================================================

const districts = [

  "Bagalkot",
  "Ballari",
  "Belagavi",
  "Bangalore Rural",
  "Bangalore Urban",
  "Bidar",
  "Chamarajanagar",
  "Chikballapur",
  "Chikkamagaluru",
  "Chitradurga",
  "Dakshina Kannada",
  "Davanagere",
  "Dharwad",
  "Gadag",
  "Hassan",
  "Haveri",
  "Kalaburagi",
  "Kodagu",
  "Kolar",
  "Koppal",
  "Mandya",
  "Mysore",
  "Raichur",
  "Ramanagara",
  "Shivamogga",
  "Tumakuru",
  "Udupi",
  "Uttara Kannada",
  "Vijayapura",
  "Yadgir"

];

// ======================================================
// TALUK DATABASE
// ======================================================

const taluks = {

  "Mandya": [
    "Mandya",
    "Maddur",
    "Malavalli",
    "Nagamangala",
    "Pandavapura",
    "Srirangapatna",
    "Krishnarajpet"
  ],

  "Mysore": [
    "Mysore",
    "Nanjangud",
    "Hunsur",
    "Periyapatna",
    "T Narasipura",
    "KR Nagar"
  ],

  "Kolar": [
    "Kolar",
    "KGF",
    "Mulbagal",
    "Bangarapet",
    "Malur",
    "Srinivaspur"
  ],

  "Bangalore Urban": [
    "Bangalore South",
    "Bangalore North",
    "Yelahanka",
    "Anekal"
  ],

  "Tumakuru": [
    "Tumakuru",
    "Gubbi",
    "Tiptur",
    "Kunigal",
    "Madhugiri"
  ]

};

// ======================================================
// CROP CATEGORIES
// ======================================================

const cropCategories = [

  "Vegetables",
  "Fruits",
  "Grains",
  "Millets",
  "Pulses",
  "Flowers",
  "Spices",
  "Plantation Crops",
  "Leafy Vegetables",
  "Medicinal Crops",
  "Oil Seeds",
  "Commercial Crops",
  "Beverage Crops"

];

// ======================================================
// DEMAND LEVELS
// ======================================================

const demandLevels = {

  HIGH: "🔥 High",
  MEDIUM: "⚡ Medium",
  LOW: "🌱 Stable"

};

// ======================================================
// QUALITY LEVELS
// ======================================================

const qualityLevels = [

  "Excellent",
  "Good",
  "Average",
  "Poor"

];

// ======================================================
// VEHICLE TYPES
// ======================================================

const vehicleTypes = [

  {
    type: "Mini Truck",
    capacityKg: 1000,
    fuelEfficiency: "High"
  },

  {
    type: "Pickup Vehicle",
    capacityKg: 700,
    fuelEfficiency: "Medium"
  },

  {
    type: "Tempo",
    capacityKg: 2000,
    fuelEfficiency: "Medium"
  },

  {
    type: "Large Truck",
    capacityKg: 6000,
    fuelEfficiency: "Low"
  }

];

// ======================================================
// LOGISTICS ROUTES
// ======================================================

const logisticsRoutes = [

  {
    from: "Kolar",
    to: "Bangalore Urban",
    distanceKm: 70,
    avgCost: 1800,
    sharedTransportAvailable: true
  },

  {
    from: "Mandya",
    to: "Mysore",
    distanceKm: 45,
    avgCost: 1200,
    sharedTransportAvailable: true
  },

  {
    from: "Tumakuru",
    to: "Bangalore Urban",
    distanceKm: 90,
    avgCost: 2100,
    sharedTransportAvailable: true
  },

  {
    from: "Hassan",
    to: "Mangalore",
    distanceKm: 170,
    avgCost: 4200,
    sharedTransportAvailable: false
  }

];

// ======================================================
// MARKET PRICE SYSTEM
// ======================================================

const marketPrices = {

  Tomato: {
    "Bangalore Urban": 32,
    Mysore: 28,
    Kolar: 35,
    Mandya: 30
  },

  Onion: {
    "Bangalore Urban": 42,
    Mysore: 38,
    Kolar: 40,
    Tumakuru: 39
  },

  Potato: {
    "Bangalore Urban": 36,
    Mysore: 34,
    Hassan: 35,
    Mandya: 33
  },

  Mango: {
    "Bangalore Urban": 85,
    Mysore: 80,
    Kolar: 88,
    Ramanagara: 82
  }

};

// ======================================================
// AI CONFIGURATION
// ======================================================

const aiConfig = {

  spoilageRiskLevels: {

    LOW: "Low Risk",
    MEDIUM: "Medium Risk",
    HIGH: "High Risk"

  },

  freshnessGrades: [

    "Fresh",
    "Moderate",
    "Risky",
    "Spoiling"

  ],

  supportedAnalysis: [

    "Color Quality",
    "Freshness Detection",
    "Size Detection",
    "Damage Detection",
    "Demand Prediction",
    "Market Recommendation"

  ]

};

// ======================================================
// SUSTAINABILITY TRACKING
// ======================================================

const sustainabilityMetrics = {

  sharedTransportSavings: "30% Fuel Reduction",

  carbonReduction:
  "Lower carbon emissions using optimized logistics",

  foodWasteReduction:
  "AI spoilage prediction reduces food waste"

};

// ======================================================
// FUTURE AI FEATURES
// ======================================================

const futureFeatures = [

  "TensorFlow.js Crop Analysis",
  "Disease Detection",
  "Satellite Monitoring",
  "Drone Integration",
  "Real-Time GPS Tracking",
  "AI Demand Forecasting",
  "Warehouse Intelligence"

];

// ======================================================
// SYSTEM STATUS
// ======================================================

console.log(
  "🌾 AgriVision Intelligence Database Loaded"
);


// ======================================================
// CROP INTELLIGENCE DATABASE - PART 2
// ======================================================

const cropDatabase = [

  // ======================================================
  // VEGETABLES
  // ======================================================

  {
    name: "Tomato",
    kannada: "ಟೊಮೇಟೊ",
    category: "Vegetables",
    basePrice: 32,
    demand: demandLevels.HIGH,
    shelfLifeDays: 5,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Onion",
    kannada: "ಈರುಳ್ಳಿ",
    category: "Vegetables",
    basePrice: 42,
    demand: demandLevels.HIGH,
    shelfLifeDays: 20,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: false
  },

  {
    name: "Potato",
    kannada: "ಆಲೂಗಡ್ಡೆ",
    category: "Vegetables",
    basePrice: 36,
    demand: demandLevels.HIGH,
    shelfLifeDays: 30,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: false
  },

  {
    name: "Brinjal",
    kannada: "ಬದನೆಕಾಯಿ",
    category: "Vegetables",
    basePrice: 28,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 6,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Carrot",
    kannada: "ಗಜ್ಜರಿ",
    category: "Vegetables",
    basePrice: 48,
    demand: demandLevels.HIGH,
    shelfLifeDays: 12,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: false
  },

  {
    name: "Cabbage",
    kannada: "ಕೋಸು",
    category: "Vegetables",
    basePrice: 24,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 10,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: false
  },

  {
    name: "Cauliflower",
    kannada: "ಹೂಕೋಸು",
    category: "Vegetables",
    basePrice: 34,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 7,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Beans",
    kannada: "ಬೀನ್ಸ್",
    category: "Vegetables",
    basePrice: 52,
    demand: demandLevels.HIGH,
    shelfLifeDays: 5,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Capsicum",
    kannada: "ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ",
    category: "Vegetables",
    basePrice: 60,
    demand: demandLevels.HIGH,
    shelfLifeDays: 8,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Green Chilli",
    kannada: "ಹಸಿಮೆಣಸಿನಕಾಯಿ",
    category: "Vegetables",
    basePrice: 75,
    demand: demandLevels.HIGH,
    shelfLifeDays: 6,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Ladies Finger",
    kannada: "ಬೆಂಡೆಕಾಯಿ",
    category: "Vegetables",
    basePrice: 44,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 5,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Cucumber",
    kannada: "ಸೌತೆಕಾಯಿ",
    category: "Vegetables",
    basePrice: 22,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 7,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Pumpkin",
    kannada: "ಕುಂಬಳಕಾಯಿ",
    category: "Vegetables",
    basePrice: 18,
    demand: demandLevels.LOW,
    shelfLifeDays: 30,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: false
  },

  {
    name: "Bottle Gourd",
    kannada: "ಸೊರೆಕಾಯಿ",
    category: "Vegetables",
    basePrice: 25,
    demand: demandLevels.LOW,
    shelfLifeDays: 8,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Ridge Gourd",
    kannada: "ಹೀರೆಕಾಯಿ",
    category: "Vegetables",
    basePrice: 30,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 7,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  // ======================================================
  // FRUITS
  // ======================================================

  {
    name: "Mango",
    kannada: "ಮಾವು",
    category: "Fruits",
    basePrice: 85,
    demand: demandLevels.HIGH,
    shelfLifeDays: 12,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Banana",
    kannada: "ಬಾಳೆಹಣ್ಣು",
    category: "Fruits",
    basePrice: 45,
    demand: demandLevels.HIGH,
    shelfLifeDays: 10,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Papaya",
    kannada: "ಪಪ್ಪಾಯಿ",
    category: "Fruits",
    basePrice: 38,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 7,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Pomegranate",
    kannada: "ದಾಳಿಂಬೆ",
    category: "Fruits",
    basePrice: 120,
    demand: demandLevels.HIGH,
    shelfLifeDays: 20,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: false
  },

  {
    name: "Watermelon",
    kannada: "ಕಲ್ಲಂಗಡಿ",
    category: "Fruits",
    basePrice: 20,
    demand: demandLevels.HIGH,
    shelfLifeDays: 9,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Muskmelon",
    kannada: "ಕರಬೂಜ",
    category: "Fruits",
    basePrice: 28,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 8,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Orange",
    kannada: "ಕಿತ್ತಳೆ",
    category: "Fruits",
    basePrice: 70,
    demand: demandLevels.HIGH,
    shelfLifeDays: 15,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: false
  },

  {
    name: "Grapes",
    kannada: "ದ್ರಾಕ್ಷಿ",
    category: "Fruits",
    basePrice: 95,
    demand: demandLevels.HIGH,
    shelfLifeDays: 8,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Guava",
    kannada: "ಸೀಬೆಹಣ್ಣು",
    category: "Fruits",
    basePrice: 40,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 6,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Jackfruit",
    kannada: "ಹಲಸು",
    category: "Fruits",
    basePrice: 55,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 10,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: false
  },

  // ======================================================
  // GRAINS
  // ======================================================

  {
    name: "Rice",
    kannada: "ಅಕ್ಕಿ",
    category: "Grains",
    basePrice: 52,
    demand: demandLevels.HIGH,
    shelfLifeDays: 180,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Wheat",
    kannada: "ಗೋಧಿ",
    category: "Grains",
    basePrice: 38,
    demand: demandLevels.HIGH,
    shelfLifeDays: 160,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Maize",
    kannada: "ಮಕ್ಕಜೋಳ",
    category: "Grains",
    basePrice: 30,
    demand: demandLevels.HIGH,
    shelfLifeDays: 140,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Ragi",
    kannada: "ರಾಗಿ",
    category: "Millets",
    basePrice: 44,
    demand: demandLevels.HIGH,
    shelfLifeDays: 200,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Jowar",
    kannada: "ಜೋಳ",
    category: "Millets",
    basePrice: 36,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 180,
    exportPotential: false,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Bajra",
    kannada: "ಸಜ್ಜೆ",
    category: "Millets",
    basePrice: 34,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 180,
    exportPotential: false,
    aiSupported: false,
    freshnessSensitive: false
  },

  // ======================================================
  // PULSES
  // ======================================================

  {
    name: "Toor Dal",
    kannada: "ತೊಗರಿಬೇಳೆ",
    category: "Pulses",
    basePrice: 115,
    demand: demandLevels.HIGH,
    shelfLifeDays: 240,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Green Gram",
    kannada: "ಹೆಸರುಕಾಳು",
    category: "Pulses",
    basePrice: 102,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 220,
    exportPotential: false,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Black Gram",
    kannada: "ಉದ್ದಿನಕಾಳು",
    category: "Pulses",
    basePrice: 108,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 220,
    exportPotential: false,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Chickpea",
    kannada: "ಕಡಲೆಕಾಳು",
    category: "Pulses",
    basePrice: 95,
    demand: demandLevels.HIGH,
    shelfLifeDays: 240,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  // ======================================================
  // FLOWERS
  // ======================================================

  {
    name: "Rose",
    kannada: "ಗುಲಾಬಿ",
    category: "Flowers",
    basePrice: 140,
    demand: demandLevels.HIGH,
    shelfLifeDays: 4,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Jasmine",
    kannada: "ಮಲ್ಲಿಗೆ",
    category: "Flowers",
    basePrice: 220,
    demand: demandLevels.HIGH,
    shelfLifeDays: 2,
    exportPotential: true,
    aiSupported: true,
    freshnessSensitive: true
  },

  {
    name: "Marigold",
    kannada: "ಚೆಂಡುಹೂ",
    category: "Flowers",
    basePrice: 60,
    demand: demandLevels.MEDIUM,
    shelfLifeDays: 5,
    exportPotential: false,
    aiSupported: true,
    freshnessSensitive: true
  },

  // ======================================================
  // SPICES
  // ======================================================

  {
    name: "Turmeric",
    kannada: "ಅರಿಶಿನ",
    category: "Spices",
    basePrice: 90,
    demand: demandLevels.HIGH,
    shelfLifeDays: 300,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Black Pepper",
    kannada: "ಕರಿಮೆಣಸು",
    category: "Spices",
    basePrice: 520,
    demand: demandLevels.HIGH,
    shelfLifeDays: 365,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Cardamom",
    kannada: "ಏಲಕ್ಕಿ",
    category: "Spices",
    basePrice: 1450,
    demand: demandLevels.HIGH,
    shelfLifeDays: 365,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  // ======================================================
  // PLANTATION CROPS
  // ======================================================

  {
    name: "Coffee",
    kannada: "ಕಾಫಿ",
    category: "Plantation Crops",
    basePrice: 280,
    demand: demandLevels.HIGH,
    shelfLifeDays: 365,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Arecanut",
    kannada: "ಅಡಿಕೆ",
    category: "Plantation Crops",
    basePrice: 420,
    demand: demandLevels.HIGH,
    shelfLifeDays: 365,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  },

  {
    name: "Coconut",
    kannada: "ತೆಂಗಿನಕಾಯಿ",
    category: "Plantation Crops",
    basePrice: 38,
    demand: demandLevels.HIGH,
    shelfLifeDays: 60,
    exportPotential: true,
    aiSupported: false,
    freshnessSensitive: false
  }

];

// ======================================================
// DATABASE STATUS
// ======================================================

console.log(
  "🌱 Crop Intelligence Database Loaded Successfully"
);
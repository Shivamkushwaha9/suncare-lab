// ============================================================================
// Suncare Laboratory — Static Data
// ============================================================================

// --- Admin & Config ---
export const ADMIN_PHONE = '1234567890';
export const SENIOR_DISCOUNT = 0.15; // 15% discount for senior citizens

// --- Lab Information ---
export const LAB_INFO = {
  name: 'Suncare Laboratory',
  tagline: 'When Test Results Demand Accuracy',
  phone: '+91 98765 43210',
  email: 'info@suncarelaboratory.com',
  address: 'Suncare Laboratory, Main Road, City Center',
  timings: 'Mon - Sat: 7:00 AM - 8:00 PM | Sun: 8:00 AM - 2:00 PM',
  homeSampleCollection: true,
  reportDelivery: 'Same Day / Next Day',
  website: 'www.suncarelaboratory.com',
};

// --- Tests ---
export const tests = [
  {
    id: 'cbc',
    name: 'CBC (Complete Blood Count)',
    category: 'Blood Test',
    parameters: [
      'Hemoglobin (Hb)',
      'Total RBC, WBC Count',
      'Platelet Count',
      'PCV / HCT',
      'MCV, MCH, MCHC',
      'Differential Count',
    ],
    description:
      'Complete analysis of blood cells to detect anemia, infection & other disorders.',
    marketPrice: 300,
    price: 150,
    isNew: false,
    icon: '🔬',
  },
  {
    id: 'lipid',
    name: 'Lipid Profile',
    category: 'Heart Health',
    parameters: [
      'Total Cholesterol',
      'Triglycerides',
      'HDL Cholesterol',
      'LDL Cholesterol',
      'VLDL Cholesterol',
    ],
    description: 'Assesses cholesterol levels & risk of heart disease.',
    marketPrice: 800,
    price: 400,
    isNew: false,
    icon: '❤️',
  },
  {
    id: 'liver',
    name: 'Liver Profile (LFT)',
    category: 'Liver Health',
    parameters: [
      'Bilirubin (Total & Direct)',
      'SGOT (AST)',
      'SGPT (ALT)',
      'ALP (Alkaline Phosphatase)',
      'Total Protein',
      'Albumin, Globulin',
    ],
    description: 'Evaluates liver function & detects liver diseases.',
    marketPrice: 900,
    price: 450,
    isNew: false,
    icon: '🫁',
  },
  {
    id: 'hba1c',
    name: 'HbA1c (Glycated Hemoglobin)',
    category: 'Diabetes',
    parameters: ['Glycated Hemoglobin (Last 2-3 Months Average Sugar)'],
    description: 'Monitors long-term blood sugar control.',
    marketPrice: 700,
    price: 400,
    isNew: false,
    icon: '🩸',
  },
  {
    id: 'thyroid',
    name: 'Thyroid Profile (T3, T4, TSH)',
    category: 'Thyroid',
    parameters: [
      'Total T3',
      'Total T4',
      'TSH (Thyroid Stimulating Hormone)',
    ],
    description: 'Checks thyroid function & hormone imbalance.',
    marketPrice: 600,
    price: 350,
    isNew: false,
    icon: '🦋',
  },
  {
    id: 'vitb12',
    name: 'Vitamin B12',
    category: 'Vitamins',
    parameters: ['Vitamin B12'],
    description: 'Detects Vitamin B12 deficiency.',
    marketPrice: 1000,
    price: 600,
    isNew: false,
    icon: '💊',
  },
  {
    id: 'sugar',
    name: 'Sugar (Fasting)',
    category: 'Diabetes',
    parameters: ['Fasting Blood Sugar (FBS)'],
    description: 'Measures blood sugar level after fasting.',
    marketPrice: 120,
    price: 80,
    isNew: true,
    icon: '🍬',
  },
  {
    id: 'electrolytes',
    name: 'Electrolytes Panel',
    category: 'Kidney Health',
    parameters: ['Sodium (Na+)', 'Potassium (K+)', 'Chloride (Cl-)'],
    description: 'Checks body salt balance & kidney function.',
    marketPrice: 500,
    price: 300,
    isNew: false,
    icon: '⚡',
  },
  {
    id: 'kidney',
    name: 'Kidney Profile (KFT)',
    category: 'Kidney Health',
    parameters: ['Urea', 'Creatinine'],
    description: 'Evaluates kidney function.',
    marketPrice: 1600,
    price: 1000,
    isNew: false,
    icon: '🫘',
  },
  {
    id: 'iron',
    name: 'Iron Profile',
    category: 'Blood Test',
    parameters: ['Serum Iron', 'TIBC', 'Ferritin'],
    description: 'Detects iron deficiency & anemia.',
    marketPrice: 700,
    price: 400,
    isNew: false,
    icon: '🧲',
  },
];

// --- Packages ---
export const packages = [
  {
    id: 'full-body',
    name: 'Complete Full Body Checkup Package',
    description: 'Take a step today for a healthier tomorrow',
    price: 1800,
    testsIncluded: [
      'CBC',
      'LFT - Liver Function Test',
      'KFT - Kidney Function Test',
      'Lipid Profile (Cholesterol, HDL, Triglyceride)',
      'Thyroid Profile (T3, T4, TSH)',
      'HbA1c (Diabetes)',
      'Vitamin B12',
      'Vitamin D3',
      'Urine Routine',
      'Iron Studies',
    ],
    fastingRequired: '12 Hours',
    icon: '🏥',
    popular: true,
  },
];

// --- Why Choose Us ---
export const whyChooseUs = [
  {
    id: 1,
    title: 'Accurate Results',
    description:
      'State-of-the-art equipment and experienced technicians ensure precise and reliable test results every time.',
    icon: '🎯',
  },
  {
    id: 2,
    title: 'Affordable Prices',
    description:
      'Quality healthcare testing at prices that are accessible to everyone. Up to 50% off on market rates.',
    icon: '💰',
  },
  {
    id: 3,
    title: 'Quick Reports',
    description:
      'Same-day and next-day report delivery. Get your results fast so you can take timely action.',
    icon: '⚡',
  },
  {
    id: 4,
    title: 'Home Sample Collection',
    description:
      'Free home sample collection service. Our trained phlebotomists visit your doorstep at your convenience.',
    icon: '🏠',
  },
  {
    id: 5,
    title: 'Senior Citizen Discount',
    description:
      'Special 15% discount for senior citizens on all tests and packages. Because care has no age limit.',
    icon: '👴',
  },
  {
    id: 6,
    title: 'NABL Certified',
    description:
      'Accredited laboratory following strict quality control protocols and international standards.',
    icon: '✅',
  },
];

// --- Categories (for filtering tests on the frontend) ---
export const categories = [
  { id: 'all', name: 'All Tests', icon: '🧪' },
  { id: 'blood-test', name: 'Blood Test', icon: '🔬' },
  { id: 'heart-health', name: 'Heart Health', icon: '❤️' },
  { id: 'liver-health', name: 'Liver Health', icon: '🫁' },
  { id: 'diabetes', name: 'Diabetes', icon: '🩸' },
  { id: 'thyroid', name: 'Thyroid', icon: '🦋' },
  { id: 'vitamins', name: 'Vitamins', icon: '💊' },
  { id: 'kidney-health', name: 'Kidney Health', icon: '🫘' },
];

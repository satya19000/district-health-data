// Realistic mock data for the District Health Intelligence Command Center.
// Replace with live data from uploads/HMIS once the import engine is wired up.

export const districtSummary = {
  population: 2_438_000,
  phcs: 84,
  subCenters: 412,
  anms: 612,
  ashas: 1840,
  pendingReports: 17,
};

export const kpis = [
  { key: "anc", label: "ANC 4+ Coverage", value: 78.4, target: 90, unit: "%", trend: +2.1, tone: "warning" as const },
  { key: "imm", label: "Full Immunization", value: 86.2, target: 95, unit: "%", trend: +1.4, tone: "warning" as const },
  { key: "ifa", label: "IFA Compliance", value: 64.8, target: 80, unit: "%", trend: -0.7, tone: "danger" as const },
  { key: "inst", label: "Institutional Deliveries", value: 94.1, target: 95, unit: "%", trend: +0.5, tone: "success" as const },
  { key: "mmr", label: "MMR (per 100k)", value: 92, target: 70, unit: "", trend: -3, tone: "warning" as const },
  { key: "imr", label: "IMR (per 1000)", value: 24, target: 20, unit: "", trend: -1, tone: "warning" as const },
  { key: "tb", label: "TB Treatment Success", value: 89.6, target: 90, unit: "%", trend: +0.9, tone: "success" as const },
  { key: "hr", label: "High-Risk Pregnancies", value: 1284, target: 0, unit: "", trend: +42, tone: "danger" as const },
];

export const monthlyTrends = [
  { month: "May", anc: 71, immunization: 82, tb: 84, hr: 1100 },
  { month: "Jun", anc: 73, immunization: 83, tb: 85, hr: 1140 },
  { month: "Jul", anc: 74, immunization: 84, tb: 86, hr: 1180 },
  { month: "Aug", anc: 75, immunization: 85, tb: 87, hr: 1205 },
  { month: "Sep", anc: 76, immunization: 85, tb: 88, hr: 1230 },
  { month: "Oct", anc: 77, immunization: 86, tb: 89, hr: 1260 },
  { month: "Nov", anc: 78, immunization: 86, tb: 90, hr: 1284 },
];

export const programMix = [
  { name: "Maternal", value: 28 },
  { name: "Child", value: 22 },
  { name: "Immunization", value: 18 },
  { name: "TB / NCD", value: 16 },
  { name: "Family Planning", value: 10 },
  { name: "Nutrition", value: 6 },
];

export const phcRanking = [
  { name: "PHC Gandipet", mandal: "Rajendranagar", score: 94, anc: 92, imm: 96, status: "good" },
  { name: "PHC Maheshwaram", mandal: "Shamshabad", score: 91, anc: 88, imm: 94, status: "good" },
  { name: "PHC Shankarpalli", mandal: "Chevella", score: 88, anc: 85, imm: 91, status: "good" },
  { name: "PHC Moinabad", mandal: "Moinabad", score: 79, anc: 76, imm: 82, status: "warn" },
  { name: "PHC Yacharam", mandal: "Yacharam", score: 74, anc: 71, imm: 78, status: "warn" },
  { name: "PHC Manchal", mandal: "Manchal", score: 68, anc: 62, imm: 74, status: "danger" },
  { name: "PHC Kandukur", mandal: "Kandukur", score: 61, anc: 58, imm: 70, status: "danger" },
  { name: "PHC Kadthal", mandal: "Kadthal", score: 56, anc: 52, imm: 66, status: "danger" },
];

export const mandalHeat = [
  { mandal: "Rajendranagar", anc: 92, imm: 96, tb: 91, risk: 12 },
  { mandal: "Shamshabad", anc: 88, imm: 94, tb: 89, risk: 18 },
  { mandal: "Chevella", anc: 85, imm: 91, tb: 86, risk: 24 },
  { mandal: "Moinabad", anc: 76, imm: 82, tb: 80, risk: 41 },
  { mandal: "Yacharam", anc: 71, imm: 78, tb: 77, risk: 52 },
  { mandal: "Manchal", anc: 62, imm: 74, tb: 73, risk: 64 },
  { mandal: "Kandukur", anc: 58, imm: 70, tb: 70, risk: 71 },
  { mandal: "Kadthal", anc: 52, imm: 66, tb: 68, risk: 78 },
];

export const alerts = [
  { id: "a1", level: "danger" as const, title: "Outbreak signal: Dengue cases ↑ 38% in Kadthal", time: "2h ago" },
  { id: "a2", level: "warning" as const, title: "12 high-risk pregnancies overdue for ANC4 in Manchal", time: "5h ago" },
  { id: "a3", level: "warning" as const, title: "Immunization coverage dropped to 66% in Kandukur", time: "1d ago" },
  { id: "a4", level: "info" as const, title: "Monthly HMIS submission deadline in 3 days", time: "1d ago" },
];

export const immunizationByAntigen = [
  { antigen: "BCG", coverage: 97 },
  { antigen: "OPV-0", coverage: 95 },
  { antigen: "Penta-1", coverage: 92 },
  { antigen: "Penta-3", coverage: 88 },
  { antigen: "Measles-1", coverage: 86 },
  { antigen: "Measles-2", coverage: 78 },
  { antigen: "DPT Booster", coverage: 72 },
];

export const tbCascade = [
  { stage: "Presumptive", value: 4820 },
  { stage: "Tested", value: 4310 },
  { stage: "Diagnosed", value: 1142 },
  { stage: "On Treatment", value: 1086 },
  { stage: "Successful", value: 973 },
];

export const anmPerformance = [
  { name: "K. Lakshmi", phc: "Gandipet", coverage: 96, due: 4, hr: 2 },
  { name: "P. Sridevi", phc: "Maheshwaram", coverage: 93, due: 7, hr: 3 },
  { name: "M. Anitha", phc: "Shankarpalli", coverage: 90, due: 9, hr: 5 },
  { name: "R. Padma", phc: "Moinabad", coverage: 82, due: 18, hr: 9 },
  { name: "S. Bhavani", phc: "Yacharam", coverage: 76, due: 24, hr: 12 },
  { name: "V. Kavitha", phc: "Manchal", coverage: 68, due: 31, hr: 17 },
  { name: "L. Sunitha", phc: "Kandukur", coverage: 61, due: 38, hr: 21 },
];

// Approx coordinates around Rangareddy district, Telangana
export const mandalGeo = [
  { mandal: "Rajendranagar", lat: 17.3200, lng: 78.4000, risk: 12, anc: 92, imm: 96 },
  { mandal: "Shamshabad",    lat: 17.2400, lng: 78.4100, risk: 18, anc: 88, imm: 94 },
  { mandal: "Chevella",      lat: 17.3100, lng: 78.1400, risk: 24, anc: 85, imm: 91 },
  { mandal: "Moinabad",      lat: 17.2700, lng: 78.2200, risk: 41, anc: 76, imm: 82 },
  { mandal: "Yacharam",      lat: 17.0900, lng: 78.6200, risk: 52, anc: 71, imm: 78 },
  { mandal: "Manchal",       lat: 17.1300, lng: 78.6900, risk: 64, anc: 62, imm: 74 },
  { mandal: "Kandukur",      lat: 17.0400, lng: 78.5300, risk: 71, anc: 58, imm: 70 },
  { mandal: "Kadthal",       lat: 16.9500, lng: 78.4500, risk: 78, anc: 52, imm: 66 },
];

export const workforce = {
  total: 2452,
  active: 2317,
  onLeave: 84,
  vacant: 51,
  byCadre: [
    { cadre: "Medical Officers", sanctioned: 96, filled: 84 },
    { cadre: "Staff Nurses", sanctioned: 220, filled: 198 },
    { cadre: "ANMs", sanctioned: 640, filled: 612 },
    { cadre: "ASHAs", sanctioned: 1880, filled: 1840 },
    { cadre: "Lab Technicians", sanctioned: 110, filled: 92 },
    { cadre: "Pharmacists", sanctioned: 88, filled: 79 },
  ],
  trainingDue: [
    { name: "BEmOC refresher", count: 42, deadline: "Dec 15" },
    { name: "IMNCI module 3", count: 67, deadline: "Dec 22" },
    { name: "TB DOTS update", count: 38, deadline: "Jan 05" },
    { name: "Cold-chain handling", count: 19, deadline: "Jan 12" },
  ],
};

// ---------- Child Health (RBSK / IMNCI / SAM-MAM) ----------
export const childHealth = {
  kpis: [
    { key: "rbsk", label: "RBSK Screening", value: 82.4, target: 100, unit: "%", trend: +1.2, tone: "warning" as const },
    { key: "sam", label: "SAM Children", value: 1248, unit: "", trend: +36, tone: "danger" as const },
    { key: "mam", label: "MAM Children", value: 3420, unit: "", trend: -42, tone: "warning" as const },
    { key: "ebf", label: "Exclusive BF (<6mo)", value: 68.9, target: 80, unit: "%", trend: +0.8, tone: "warning" as const },
  ],
  growthTrend: [
    { month: "May", sam: 1080, mam: 3580 },
    { month: "Jun", sam: 1110, mam: 3540 },
    { month: "Jul", sam: 1150, mam: 3510 },
    { month: "Aug", sam: 1180, mam: 3490 },
    { month: "Sep", sam: 1212, mam: 3470 },
    { month: "Oct", sam: 1248, mam: 3420 },
  ],
  rbskConditions: [
    { name: "Cardiac", value: 142 },
    { name: "Cleft Lip/Palate", value: 38 },
    { name: "Club Foot", value: 64 },
    { name: "Vision", value: 312 },
    { name: "Hearing", value: 188 },
    { name: "Anemia", value: 1820 },
  ],
};

// ---------- NCD (Hypertension / Diabetes / Cancer screening) ----------
export const ncd = {
  kpis: [
    { key: "scr", label: "Adults Screened (30+)", value: 412_318, unit: "", trend: +12_400, tone: "success" as const },
    { key: "htn", label: "Hypertension Detected", value: 48_212, unit: "", trend: +1_240, tone: "warning" as const },
    { key: "dm",  label: "Diabetes Detected", value: 31_402, unit: "", trend: +980, tone: "warning" as const },
    { key: "ctl", label: "BP Controlled", value: 58.4, target: 70, unit: "%", trend: +1.6, tone: "warning" as const },
  ],
  screeningTrend: [
    { month: "May", screened: 58_000, positive: 9_800 },
    { month: "Jun", screened: 61_200, positive: 10_400 },
    { month: "Jul", screened: 64_400, positive: 10_950 },
    { month: "Aug", screened: 67_800, positive: 11_300 },
    { month: "Sep", screened: 71_200, positive: 11_900 },
    { month: "Oct", screened: 74_800, positive: 12_400 },
  ],
  cancerScreen: [
    { type: "Oral", screened: 142_300, suspected: 412 },
    { type: "Breast", screened: 98_400, suspected: 286 },
    { type: "Cervical", screened: 76_200, suspected: 198 },
  ],
};

// ---------- Vector-borne (Dengue / Malaria / Chikungunya) ----------
export const vector = {
  kpis: [
    { key: "den", label: "Dengue cases (YTD)", value: 1842, unit: "", trend: +124, tone: "danger" as const },
    { key: "mal", label: "Malaria cases (YTD)", value: 312, unit: "", trend: -18, tone: "success" as const },
    { key: "chk", label: "Chikungunya (YTD)", value: 96, unit: "", trend: +6, tone: "warning" as const },
    { key: "fog", label: "Fogging compliance", value: 78.2, target: 95, unit: "%", trend: -1.4, tone: "warning" as const },
  ],
  outbreakTrend: [
    { week: "W36", dengue: 84, malaria: 18, chikun: 4 },
    { week: "W37", dengue: 102, malaria: 16, chikun: 6 },
    { week: "W38", dengue: 138, malaria: 14, chikun: 8 },
    { week: "W39", dengue: 172, malaria: 12, chikun: 9 },
    { week: "W40", dengue: 210, malaria: 11, chikun: 11 },
    { week: "W41", dengue: 248, malaria: 10, chikun: 12 },
    { week: "W42", dengue: 276, malaria: 9, chikun: 14 },
  ],
  hotspots: [
    { mandal: "Kadthal", cases: 312, level: "danger" as const },
    { mandal: "Kandukur", cases: 248, level: "danger" as const },
    { mandal: "Manchal", cases: 184, level: "warning" as const },
    { mandal: "Yacharam", cases: 126, level: "warning" as const },
    { mandal: "Moinabad", cases: 84, level: "warning" as const },
  ],
};


export interface Patient {
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  patientId: string;
  lastReport: string;
  avatarUrl?: string;
}

export interface BloodMetric {
  key: string;
  name: string;
  value: number;
  unit: string;
  status: "NORMAL" | "HIGH" | "LOW" | "OPTIMAL";
  trend: number; // % change
  range: string;
}

export interface ReportRow {
  id: string;
  date: string;
  type: string;
  category: "CBC" | "Lipid" | "Metabolic";
  status: "FINALIZED" | "PENDING";
}

export interface ActionItem {
  id: string;
  title: string;
  subtitle: string;
  icon: "calendar" | "kit" | "bell";
  tone: "rose" | "emerald" | "sky";
}

export const patient: Patient = {
  name: "Alex Rivers",
  age: 34,
  gender: "Male",
  bloodGroup: "O+",
  patientId: "#8821",
  lastReport: "Oct 24",
};

export const healthStatus = {
  status: "Needs Attention" as const,
  finalized: true,
  normalCount: 5,
  attentionCount: 2,
  lastAnalysis: "Oct 24, 2023",
};

export const aiSummary = {
  overall:
    "Your overall health is stable, Alex. Most markers are within optimal ranges, though your body currently shows signs of minor inflammation or a recent immune response.",
  healthy: [
    "Metabolic panel shows excellent glucose control.",
    "Cholesterol levels are within optimal range.",
    "Red blood cell count is highly consistent.",
  ],
  attention: [
    { label: "Elevated WBC", text: "11.2 (Range: 4.5 - 11.0)." },
    { label: "Vitamin D", text: "Remains on the lower end of normal." },
  ],
  recommendations: [
    { icon: "utensils", text: "Increase antioxidant-rich foods like berries and leafy greens." },
    { icon: "moon", text: "Ensure 7-9 hours of sleep for immune stabilization." },
    { icon: "scroll", text: "Re-test WBC levels in 4 weeks." },
    { icon: "droplet", text: "Maintain current hydration levels (met objective)." },
  ],
};

export const upcomingActions: ActionItem[] = [
  { id: "1", title: "Follow-up WBC Check", subtitle: "Scheduled for Nov 2023", icon: "calendar", tone: "rose" },
  { id: "2", title: "Annual Wellness Exam", subtitle: "Due May 2024", icon: "kit", tone: "emerald" },
  { id: "3", title: "Vitamin D Reminder", subtitle: "Daily Supplementation", icon: "bell", tone: "sky" },
];

export const bloodMetrics: BloodMetric[] = [
  { key: "hgb", name: "Hemoglobin", value: 14.2, unit: "g/dL", status: "NORMAL", trend: 5, range: "13.5 - 17.5" },
  { key: "wbc", name: "WBC", value: 11.2, unit: "x10³/µL", status: "HIGH", trend: 12, range: "4.5 - 11.0" },
  { key: "rbc", name: "RBC", value: 5.1, unit: "m/µL", status: "NORMAL", trend: 0, range: "4.7 - 6.1" },
  { key: "plt", name: "Platelets", value: 245, unit: "k/µL", status: "NORMAL", trend: -2, range: "150 - 450" },
  { key: "glu", name: "Glucose", value: 98, unit: "mg/dL", status: "OPTIMAL", trend: 0, range: "70 - 99" },
  { key: "chol", name: "Cholesterol", value: 188, unit: "mg/dL", status: "NORMAL", trend: -3, range: "< 200" },
];

export const trendData = {
  hemoglobin: [
    { month: "MAY", value: 13.6 },
    { month: "JUN", value: 13.4 },
    { month: "JUL", value: 14.0 },
    { month: "AUG", value: 14.5 },
    { month: "SEP", value: 14.3 },
    { month: "OCT", value: 14.6 },
  ],
  bloodSugar: [
    { month: "MAY", value: 92 },
    { month: "JUN", value: 95 },
    { month: "JUL", value: 99 },
    { month: "AUG", value: 102 },
    { month: "SEP", value: 97 },
    { month: "OCT", value: 98 },
  ],
};

export const reports: ReportRow[] = [
  { id: "r1", date: "Oct 24, 2023", type: "Comprehensive Metabolic Panel", category: "Metabolic", status: "FINALIZED" },
  { id: "r2", date: "Aug 12, 2023", type: "Lipid Profile", category: "Lipid", status: "FINALIZED" },
  { id: "r3", date: "May 03, 2023", type: "Complete Blood Count", category: "CBC", status: "FINALIZED" },
];

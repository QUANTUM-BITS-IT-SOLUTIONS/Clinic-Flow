// Mock data for ClinicOS Performance Intelligence modules

import { mockPatients, type Patient } from "./mock-data";

// ── Patient Lifecycle ──

export type LifecycleStage = "first-visit" | "diagnosis" | "treatment" | "follow-up" | "retained" | "churned";

export interface PatientLifecycleItem {
  patient: Patient;
  stage: LifecycleStage;
  daysSinceLastVisit: number;
  totalVisits: number;
  totalRevenue: number;
  firstVisitDate: string;
  lastVisitDate: string;
}

export const mockLifecycleData: PatientLifecycleItem[] = [
  { patient: mockPatients[0], stage: "follow-up", daysSinceLastVisit: 2, totalVisits: 8, totalRevenue: 12400, firstVisitDate: "2025-06-10", lastVisitDate: "2026-02-20" },
  { patient: mockPatients[1], stage: "treatment", daysSinceLastVisit: 3, totalVisits: 4, totalRevenue: 6200, firstVisitDate: "2025-11-05", lastVisitDate: "2026-02-19" },
  { patient: mockPatients[2], stage: "retained", daysSinceLastVisit: 1, totalVisits: 12, totalRevenue: 18600, firstVisitDate: "2025-03-15", lastVisitDate: "2026-02-21" },
  { patient: mockPatients[3], stage: "first-visit", daysSinceLastVisit: 1, totalVisits: 1, totalRevenue: 500, firstVisitDate: "2026-02-21", lastVisitDate: "2026-02-21" },
  { patient: mockPatients[4], stage: "churned", daysSinceLastVisit: 52, totalVisits: 3, totalRevenue: 4200, firstVisitDate: "2025-08-20", lastVisitDate: "2026-01-01" },
];

export const mockLifecycleFunnel = [
  { stage: "First Visit", count: 120, color: "hsl(217, 91%, 60%)" },
  { stage: "Diagnosis", count: 105, color: "hsl(200, 80%, 55%)" },
  { stage: "Treatment", count: 82, color: "hsl(142, 71%, 45%)" },
  { stage: "Follow-up", count: 64, color: "hsl(38, 92%, 50%)" },
  { stage: "Retained", count: 48, color: "hsl(270, 60%, 55%)" },
];

// ── Churn Prediction ──

export type ChurnRisk = "high" | "medium" | "low";

export interface ChurnPredictionItem {
  patient: Patient;
  riskScore: number;
  riskLevel: ChurnRisk;
  factors: string[];
  lastVisit: string;
  missedFollowUps: number;
  predictedChurnDate: string;
}

export const mockChurnPredictions: ChurnPredictionItem[] = [
  { patient: mockPatients[4], riskScore: 89, riskLevel: "high", factors: ["No visit in 52 days", "Incomplete treatment plan", "Missed 2 follow-ups"], lastVisit: "2026-01-01", missedFollowUps: 2, predictedChurnDate: "2026-03-01" },
  { patient: mockPatients[0], riskScore: 42, riskLevel: "medium", factors: ["Diabetes requires regular visits", "Last HbA1c overdue"], lastVisit: "2026-02-20", missedFollowUps: 0, predictedChurnDate: "2026-04-15" },
  { patient: mockPatients[3], riskScore: 65, riskLevel: "medium", factors: ["First-time visitor", "No follow-up scheduled", "Young demographic"], lastVisit: "2026-02-21", missedFollowUps: 0, predictedChurnDate: "2026-03-20" },
  { patient: mockPatients[1], riskScore: 18, riskLevel: "low", factors: ["Active prenatal care", "Regular visits"], lastVisit: "2026-02-19", missedFollowUps: 0, predictedChurnDate: "N/A" },
  { patient: mockPatients[2], riskScore: 12, riskLevel: "low", factors: ["Long-term patient", "Regular BP management"], lastVisit: "2026-02-21", missedFollowUps: 0, predictedChurnDate: "N/A" },
];

export const mockChurnDistribution = [
  { name: "High Risk", value: 15, color: "hsl(0, 84%, 60%)" },
  { name: "Medium Risk", value: 32, color: "hsl(38, 92%, 50%)" },
  { name: "Low Risk", value: 73, color: "hsl(142, 71%, 45%)" },
];

// ── Treatment Conversion Funnel ──

export interface ConversionStage {
  stage: string;
  count: number;
  revenue: number;
  dropOff: number;
  dropOffRevenue: number;
}

export const mockConversionFunnel: ConversionStage[] = [
  { stage: "Consultations", count: 150, revenue: 75000, dropOff: 0, dropOffRevenue: 0 },
  { stage: "Recommended", count: 120, revenue: 180000, dropOff: 30, dropOffRevenue: 45000 },
  { stage: "Accepted", count: 92, revenue: 138000, dropOff: 28, dropOffRevenue: 42000 },
  { stage: "Completed", count: 78, revenue: 117000, dropOff: 14, dropOffRevenue: 21000 },
  { stage: "Paid", count: 72, revenue: 108000, dropOff: 6, dropOffRevenue: 9000 },
];

export interface DoctorConversion {
  name: string;
  consultations: number;
  converted: number;
  conversionRate: number;
  revenue: number;
}

export const mockDoctorConversions: DoctorConversion[] = [
  { name: "Dr. Priya Patel", consultations: 48, converted: 38, conversionRate: 79, revenue: 52000 },
  { name: "Dr. Suresh Iyer", consultations: 35, converted: 24, conversionRate: 69, revenue: 41000 },
  { name: "Dr. Meena Rao", consultations: 29, converted: 22, conversionRate: 76, revenue: 28500 },
];

// ── Performance Heatmaps ──

export interface HeatmapCell {
  day: string;
  hour: string;
  patients: number;
  revenue: number;
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const hours = ["9AM", "10AM", "11AM", "12PM", "2PM", "3PM", "4PM", "5PM"];

function generateHeatmap(): HeatmapCell[] {
  const cells: HeatmapCell[] = [];
  const patterns: Record<string, number[]> = {
    Mon: [3, 5, 6, 4, 5, 4, 3, 2],
    Tue: [4, 6, 7, 5, 6, 5, 4, 3],
    Wed: [5, 7, 8, 6, 7, 6, 5, 3],
    Thu: [4, 6, 7, 5, 5, 4, 3, 2],
    Fri: [3, 5, 6, 4, 4, 3, 2, 1],
    Sat: [6, 8, 9, 7, 5, 4, 2, 1],
  };
  for (const day of days) {
    hours.forEach((hour, i) => {
      const p = patterns[day][i];
      cells.push({ day, hour, patients: p, revenue: p * 650 });
    });
  }
  return cells;
}

export const mockHeatmapData = generateHeatmap();
export const heatmapDays = days;
export const heatmapHours = hours;

// ── WhatsApp Automation ──

export type CampaignStatus = "active" | "paused" | "draft";
export type CampaignType = "follow-up" | "birthday" | "treatment-complete" | "payment-reminder" | "feedback";

export interface AutomationCampaign {
  id: string;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  template: string;
  sentCount: number;
  responseRate: number;
  lastRun: string;
}

export const mockCampaigns: AutomationCampaign[] = [
  { id: "c1", name: "Follow-Up Reminders", type: "follow-up", status: "active", template: "Hi {patient_name}, this is a reminder for your follow-up appointment with {doctor_name} on {date}. Reply YES to confirm.", sentCount: 245, responseRate: 68, lastRun: "2026-02-21" },
  { id: "c2", name: "Birthday Wishes", type: "birthday", status: "active", template: "Happy Birthday, {patient_name}! 🎂 Wishing you great health. Book a wellness checkup with us today — {clinic_name}", sentCount: 89, responseRate: 42, lastRun: "2026-02-20" },
  { id: "c3", name: "Treatment Completion", type: "treatment-complete", status: "paused", template: "Dear {patient_name}, your {treatment_name} course is now complete. Please schedule a review visit with {doctor_name}.", sentCount: 156, responseRate: 55, lastRun: "2026-02-18" },
  { id: "c4", name: "Payment Reminders", type: "payment-reminder", status: "active", template: "Hi {patient_name}, you have an outstanding balance of ₹{amount}. Pay online or visit {clinic_name}.", sentCount: 78, responseRate: 72, lastRun: "2026-02-21" },
  { id: "c5", name: "Patient Feedback", type: "feedback", status: "draft", template: "Hi {patient_name}, how was your visit with {doctor_name}? Rate us 1-5. Your feedback helps us improve!", sentCount: 0, responseRate: 0, lastRun: "N/A" },
];

// ── Multi-Branch ──

export interface Branch {
  id: string;
  name: string;
  location: string;
  manager: string;
  revenue: number;
  patients: number;
  occupancy: number;
  doctors: number;
  rating: number;
  trend: "up" | "down" | "stable";
}

export const mockBranches: Branch[] = [
  { id: "b1", name: "Sharma Health Clinic — Main", location: "Koramangala, Bangalore", manager: "Dr. Rajesh Sharma", revenue: 485000, patients: 320, occupancy: 82, doctors: 4, rating: 4.6, trend: "up" },
  { id: "b2", name: "Sharma Health — HSR Layout", location: "HSR Layout, Bangalore", manager: "Dr. Anand Kumar", revenue: 312000, patients: 210, occupancy: 68, doctors: 3, rating: 4.3, trend: "stable" },
  { id: "b3", name: "Sharma Health — Whitefield", location: "Whitefield, Bangalore", manager: "Dr. Kavita Nair", revenue: 278000, patients: 185, occupancy: 59, doctors: 2, rating: 4.1, trend: "down" },
];

export const mockBranchComparison = [
  { name: "Main", revenue: 485000, patients: 320 },
  { name: "HSR Layout", revenue: 312000, patients: 210 },
  { name: "Whitefield", revenue: 278000, patients: 185 },
];

// ── Performance Score ──

export const mockPerformanceScore = {
  overall: 78,
  retention: 72,
  revenue: 84,
  efficiency: 76,
  satisfaction: 81,
};

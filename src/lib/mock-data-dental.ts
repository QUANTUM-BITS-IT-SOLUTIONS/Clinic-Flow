// Dental-specific mock data for ClinicOS

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "doctor" | "receptionist" | "hygienist";
  specialty?: string;
  status: "Active" | "Inactive";
  joinedDate: string;
}

export const mockStaff: StaffMember[] = [
  { id: "s1", name: "Dr. Rajesh Sharma", email: "admin@clinicos.in", phone: "9876500001", role: "admin", specialty: "Prosthodontics", status: "Active", joinedDate: "2020-01-15" },
  { id: "s2", name: "Dr. Priya Patel", email: "priya@clinicos.in", phone: "9876500002", role: "doctor", specialty: "General Dentistry", status: "Active", joinedDate: "2021-03-10" },
  { id: "s3", name: "Anita Verma", email: "anita@clinicos.in", phone: "9876500003", role: "receptionist", status: "Active", joinedDate: "2021-06-01" },
  { id: "s4", name: "Dr. Suresh Iyer", email: "suresh@clinicos.in", phone: "9876500004", role: "doctor", specialty: "Orthodontics", status: "Active", joinedDate: "2022-01-20" },
  { id: "s5", name: "Kavita Singh", email: "kavita@clinicos.in", phone: "9876500005", role: "hygienist", status: "Active", joinedDate: "2022-08-15" },
  { id: "s6", name: "Dr. Meena Rao", email: "meena@clinicos.in", phone: "9876500006", role: "doctor", specialty: "Endodontics", status: "Inactive", joinedDate: "2021-11-01" },
];

export interface ClinicSettings {
  clinicName: string;
  address: string;
  phone: string;
  email: string;
  gstin: string;
  defaultGstRate: number;
  currencySymbol: string;
  invoicePrefix: string;
  workingHours: { day: string; open: string; close: string; enabled: boolean }[];
  notifications: { sms: boolean; whatsapp: boolean; email: boolean };
}

export const defaultClinicSettings: ClinicSettings = {
  clinicName: "Sharma Dental Clinic",
  address: "42, MG Road, Sector 15, Gurugram, Haryana 122001",
  phone: "0124-4567890",
  email: "info@sharmadental.in",
  gstin: "06AABCS1234D1ZA",
  defaultGstRate: 18,
  currencySymbol: "₹",
  invoicePrefix: "SDC",
  workingHours: [
    { day: "Monday", open: "09:00", close: "19:00", enabled: true },
    { day: "Tuesday", open: "09:00", close: "19:00", enabled: true },
    { day: "Wednesday", open: "09:00", close: "19:00", enabled: true },
    { day: "Thursday", open: "09:00", close: "19:00", enabled: true },
    { day: "Friday", open: "09:00", close: "19:00", enabled: true },
    { day: "Saturday", open: "09:00", close: "14:00", enabled: true },
    { day: "Sunday", open: "00:00", close: "00:00", enabled: false },
  ],
  notifications: { sms: true, whatsapp: true, email: false },
};

export interface TreatmentPlan {
  id: string;
  patientId: string;
  patientName: string;
  createdDate: string;
  doctor: string;
  status: "Proposed" | "Accepted" | "In Progress" | "Completed";
  procedures: TreatmentProcedure[];
}

export interface TreatmentProcedure {
  name: string;
  tooth?: string;
  cost: number;
  status: "Pending" | "In Progress" | "Done";
}

export const mockTreatmentPlans: TreatmentPlan[] = [
  {
    id: "tp1", patientId: "SHC-0001", patientName: "Amit Kumar", createdDate: "2026-02-10", doctor: "Dr. Priya Patel", status: "In Progress",
    procedures: [
      { name: "Root Canal Treatment", tooth: "#36", cost: 8000, status: "Done" },
      { name: "Zirconia Crown", tooth: "#36", cost: 12000, status: "In Progress" },
      { name: "Scaling & Polishing", cost: 1500, status: "Pending" },
    ],
  },
  {
    id: "tp2", patientId: "SHC-0002", patientName: "Sunita Devi", createdDate: "2026-02-14", doctor: "Dr. Suresh Iyer", status: "Accepted",
    procedures: [
      { name: "Orthodontic Braces (Metal)", cost: 35000, status: "Pending" },
      { name: "Scaling & Polishing", cost: 1500, status: "Pending" },
    ],
  },
  {
    id: "tp3", patientId: "SHC-0003", patientName: "Ravi Shankar", createdDate: "2026-02-18", doctor: "Dr. Priya Patel", status: "Proposed",
    procedures: [
      { name: "Dental Implant", tooth: "#46", cost: 30000, status: "Pending" },
      { name: "Bone Grafting", tooth: "#46", cost: 8000, status: "Pending" },
      { name: "Implant Crown", tooth: "#46", cost: 15000, status: "Pending" },
    ],
  },
  {
    id: "tp4", patientId: "SHC-0004", patientName: "Meera Joshi", createdDate: "2026-01-25", doctor: "Dr. Priya Patel", status: "Completed",
    procedures: [
      { name: "Composite Filling", tooth: "#14", cost: 2000, status: "Done" },
      { name: "Composite Filling", tooth: "#15", cost: 2000, status: "Done" },
      { name: "Scaling & Polishing", cost: 1500, status: "Done" },
    ],
  },
  {
    id: "tp5", patientId: "SHC-0005", patientName: "Prakash Rao", createdDate: "2026-02-20", doctor: "Dr. Suresh Iyer", status: "Accepted",
    procedures: [
      { name: "Teeth Whitening", cost: 8000, status: "Pending" },
      { name: "Veneer (Per Tooth)", tooth: "#11", cost: 12000, status: "Pending" },
      { name: "Veneer (Per Tooth)", tooth: "#21", cost: 12000, status: "Pending" },
    ],
  },
];

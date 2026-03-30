// Mock data for ClinicFlow UI shell

export type UserRole = "admin" | "doctor" | "receptionist";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  clinicName: string;
}

export const mockUsers: Record<UserRole, MockUser> = {
  admin: {
    id: "u-admin-1",
    name: "Dr. Rajesh Sharma",
    email: "admin@clinicflow.in",
    role: "admin",
    clinicName: "Sharma Dental Clinic",
  },
  doctor: {
    id: "u-doc-1",
    name: "Dr. Priya Patel",
    email: "priya@clinicflow.in",
    role: "doctor",
    clinicName: "Sharma Dental Clinic",
  },
  receptionist: {
    id: "u-rec-1",
    name: "Anita Verma",
    email: "anita@clinicflow.in",
    role: "receptionist",
    clinicName: "Sharma Dental Clinic",
  },
};

export interface Patient {
  id: string;
  patientId: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  phone: string;
  bloodGroup: string;
  lastVisit: string;
  allergies?: string;
  notes?: string;
}

export const mockPatients: Patient[] = [
  { id: "p1", patientId: "SHC-0001", name: "Amit Kumar", age: 45, gender: "Male", phone: "9876543210", bloodGroup: "B+", lastVisit: "2026-02-20", allergies: "Penicillin", notes: "Diabetic patient" },
  { id: "p2", patientId: "SHC-0002", name: "Sunita Devi", age: 32, gender: "Female", phone: "9876543211", bloodGroup: "O+", lastVisit: "2026-02-19", allergies: "None", notes: "Pregnant - 2nd trimester" },
  { id: "p3", patientId: "SHC-0003", name: "Ravi Shankar", age: 58, gender: "Male", phone: "9876543212", bloodGroup: "A+", lastVisit: "2026-02-21", allergies: "Sulfa drugs", notes: "Hypertension" },
  { id: "p4", patientId: "SHC-0004", name: "Meera Joshi", age: 27, gender: "Female", phone: "9876543213", bloodGroup: "AB+", lastVisit: "2026-02-21" },
  { id: "p5", patientId: "SHC-0005", name: "Prakash Rao", age: 65, gender: "Male", phone: "9876543214", bloodGroup: "B-", lastVisit: "2026-02-18", allergies: "Aspirin", notes: "Chronic back pain" },
];

export interface QueueItem {
  id: string;
  tokenNo: number;
  patient: Patient;
  doctor: string;
  status: "waiting" | "in-consultation" | "completed";
  appointmentTime: string;
  chiefComplaint?: string;
}

export const mockQueue: QueueItem[] = [
  { id: "q1", tokenNo: 1, patient: mockPatients[0], doctor: "Dr. Priya Patel", status: "completed", appointmentTime: "09:00", chiefComplaint: "Fever and body ache" },
  { id: "q2", tokenNo: 2, patient: mockPatients[1], doctor: "Dr. Priya Patel", status: "in-consultation", appointmentTime: "09:30", chiefComplaint: "Routine checkup" },
  { id: "q3", tokenNo: 3, patient: mockPatients[2], doctor: "Dr. Priya Patel", status: "waiting", appointmentTime: "10:00", chiefComplaint: "Blood pressure follow-up" },
  { id: "q4", tokenNo: 4, patient: mockPatients[3], doctor: "Dr. Priya Patel", status: "waiting", appointmentTime: "10:30", chiefComplaint: "Skin rash" },
  { id: "q5", tokenNo: 5, patient: mockPatients[4], doctor: "Dr. Priya Patel", status: "waiting", appointmentTime: "11:00", chiefComplaint: "Lower back pain" },
];

export interface PrescriptionItem {
  drug: string;
  dosage: string;
  frequency: string;
  duration: string;
  notes?: string;
}

export interface VisitRecord {
  id: string;
  date: string;
  doctor: string;
  diagnosis: string;
  prescription: PrescriptionItem[];
  billAmount: number;
}

export const mockVisitHistory: Record<string, VisitRecord[]> = {
  "SHC-0001": [
    { id: "v1", date: "2026-02-20", doctor: "Dr. Priya Patel", diagnosis: "Viral fever", prescription: [
      { drug: "Paracetamol 500mg", dosage: "1 tab", frequency: "3 times/day", duration: "5 days", notes: "After food" },
      { drug: "Cetirizine 10mg", dosage: "1 tab", frequency: "Once at night", duration: "5 days" },
    ], billAmount: 500 },
    { id: "v2", date: "2026-01-15", doctor: "Dr. Priya Patel", diagnosis: "Diabetes checkup", prescription: [
      { drug: "Metformin 500mg", dosage: "1 tab", frequency: "Twice daily", duration: "30 days", notes: "Before meals" },
    ], billAmount: 800 },
  ],
  "SHC-0003": [
    { id: "v3", date: "2026-02-21", doctor: "Dr. Priya Patel", diagnosis: "Hypertension follow-up", prescription: [
      { drug: "Amlodipine 5mg", dosage: "1 tab", frequency: "Once daily", duration: "30 days", notes: "Morning" },
      { drug: "Telmisartan 40mg", dosage: "1 tab", frequency: "Once daily", duration: "30 days" },
    ], billAmount: 600 },
  ],
};

export const mockStats = {
  patientsToday: 12,
  revenue: 18500,
  pendingFollowUps: 7,
  appointmentsToday: 15,
  completedConsultations: 8,
  pendingBills: 3,
  avgRevenuePerPatient: 1542,
  repeatPatientRate: 68,
};

// ── Analytics mock data ──

export const mockRevenueByDay = [
  { date: "Feb 15", revenue: 14200, patients: 10 },
  { date: "Feb 16", revenue: 16800, patients: 12 },
  { date: "Feb 17", revenue: 12500, patients: 9 },
  { date: "Feb 18", revenue: 19300, patients: 14 },
  { date: "Feb 19", revenue: 21000, patients: 16 },
  { date: "Feb 20", revenue: 17600, patients: 11 },
  { date: "Feb 21", revenue: 18500, patients: 12 },
];

export const mockRevenueByService = [
  { name: "Consultation", value: 42000, color: "hsl(217, 91%, 60%)" },
  { name: "Blood Tests", value: 18500, color: "hsl(142, 71%, 45%)" },
  { name: "X-Ray", value: 12800, color: "hsl(38, 92%, 50%)" },
  { name: "ECG", value: 9600, color: "hsl(0, 84%, 60%)" },
  { name: "Ultrasound", value: 7500, color: "hsl(270, 60%, 55%)" },
  { name: "Others", value: 5200, color: "hsl(210, 16%, 47%)" },
];

export const mockDoctorPerformance = [
  { name: "Dr. Priya Patel", patients: 48, revenue: 52000, avgTime: 18, speciality: "General" },
  { name: "Dr. Suresh Iyer", patients: 35, revenue: 41000, avgTime: 22, speciality: "Ortho" },
  { name: "Dr. Meena Rao", patients: 29, revenue: 28500, avgTime: 15, speciality: "Pediatrics" },
];

export const mockFollowUps = [
  { patient: mockPatients[0], dueDate: "2026-02-22", reason: "Diabetes checkup", daysOverdue: 0 },
  { patient: mockPatients[2], dueDate: "2026-02-18", reason: "BP follow-up", daysOverdue: 3 },
  { patient: mockPatients[4], dueDate: "2026-02-15", reason: "Back pain review", daysOverdue: 6 },
  { patient: mockPatients[1], dueDate: "2026-02-25", reason: "Prenatal checkup", daysOverdue: 0 },
];

export const mockMonthlyRevenue = [
  { month: "Sep", revenue: 285000 },
  { month: "Oct", revenue: 312000 },
  { month: "Nov", revenue: 298000 },
  { month: "Dec", revenue: 340000 },
  { month: "Jan", revenue: 365000 },
  { month: "Feb", revenue: 320000 },
];

// ── Inventory mock data ──

export interface InventoryItem {
  id: string;
  name: string;
  category: "Medicine" | "Consumable" | "Equipment";
  quantity: number;
  reorderLevel: number;
  unitPrice: number;
  expiryDate: string;
  supplier: string;
}

export const mockInventory: InventoryItem[] = [
  { id: "inv1", name: "Paracetamol 500mg", category: "Medicine", quantity: 450, reorderLevel: 100, unitPrice: 2, expiryDate: "2027-06-15", supplier: "MedSupply India" },
  { id: "inv2", name: "Amoxicillin 250mg", category: "Medicine", quantity: 85, reorderLevel: 100, unitPrice: 8, expiryDate: "2026-12-30", supplier: "PharmaCo" },
  { id: "inv3", name: "Surgical Gloves (Box)", category: "Consumable", quantity: 12, reorderLevel: 20, unitPrice: 350, expiryDate: "2027-03-10", supplier: "MedEquip" },
  { id: "inv4", name: "Syringes 5ml (Pack/100)", category: "Consumable", quantity: 8, reorderLevel: 10, unitPrice: 280, expiryDate: "2028-01-01", supplier: "MedEquip" },
  { id: "inv5", name: "Cetirizine 10mg", category: "Medicine", quantity: 320, reorderLevel: 50, unitPrice: 3, expiryDate: "2026-09-20", supplier: "PharmaCo" },
  { id: "inv6", name: "Cotton Roll (500g)", category: "Consumable", quantity: 25, reorderLevel: 10, unitPrice: 120, expiryDate: "2028-06-01", supplier: "MedSupply India" },
  { id: "inv7", name: "Metformin 500mg", category: "Medicine", quantity: 200, reorderLevel: 50, unitPrice: 5, expiryDate: "2027-04-18", supplier: "PharmaCo" },
  { id: "inv8", name: "Blood Pressure Cuff", category: "Equipment", quantity: 3, reorderLevel: 2, unitPrice: 1800, expiryDate: "N/A", supplier: "MedEquip" },
  { id: "inv9", name: "Bandage Rolls", category: "Consumable", quantity: 5, reorderLevel: 15, unitPrice: 45, expiryDate: "2027-11-30", supplier: "MedSupply India" },
  { id: "inv10", name: "Amlodipine 5mg", category: "Medicine", quantity: 180, reorderLevel: 40, unitPrice: 4, expiryDate: "2026-08-25", supplier: "PharmaCo" },
];

// ── Expenses mock data ──

export interface Expense {
  id: string;
  date: string;
  category: "Rent" | "Salaries" | "Supplies" | "Equipment" | "Utilities" | "Marketing" | "Miscellaneous";
  description: string;
  amount: number;
  paidBy: string;
}

export const mockExpenses: Expense[] = [
  { id: "e1", date: "2026-02-01", category: "Rent", description: "Clinic space rent - February", amount: 45000, paidBy: "Bank Transfer" },
  { id: "e2", date: "2026-02-01", category: "Salaries", description: "Staff salaries - February", amount: 120000, paidBy: "Bank Transfer" },
  { id: "e3", date: "2026-02-05", category: "Supplies", description: "Medical supplies restocking", amount: 18500, paidBy: "UPI" },
  { id: "e4", date: "2026-02-08", category: "Utilities", description: "Electricity bill", amount: 8200, paidBy: "Online" },
  { id: "e5", date: "2026-02-10", category: "Equipment", description: "Digital thermometers (5 units)", amount: 4500, paidBy: "Cash" },
  { id: "e6", date: "2026-02-12", category: "Marketing", description: "Google Ads - local campaign", amount: 5000, paidBy: "Card" },
  { id: "e7", date: "2026-02-14", category: "Supplies", description: "Printer paper & stationery", amount: 2200, paidBy: "Cash" },
  { id: "e8", date: "2026-02-18", category: "Miscellaneous", description: "Water dispenser refill", amount: 600, paidBy: "Cash" },
  { id: "e9", date: "2026-02-20", category: "Utilities", description: "Internet bill - February", amount: 1500, paidBy: "Online" },
  { id: "e10", date: "2026-02-21", category: "Supplies", description: "Sanitization supplies", amount: 3200, paidBy: "UPI" },
];

export const mockExpenseSummary = [
  { category: "Rent", amount: 45000, color: "hsl(217, 91%, 60%)" },
  { category: "Salaries", amount: 120000, color: "hsl(142, 71%, 45%)" },
  { category: "Supplies", amount: 23900, color: "hsl(38, 92%, 50%)" },
  { category: "Equipment", amount: 4500, color: "hsl(0, 84%, 60%)" },
  { category: "Utilities", amount: 9700, color: "hsl(270, 60%, 55%)" },
  { category: "Marketing", amount: 5000, color: "hsl(180, 60%, 45%)" },
  { category: "Miscellaneous", amount: 600, color: "hsl(210, 16%, 47%)" },
];

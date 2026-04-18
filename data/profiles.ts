// Shared data store — all per-profile data lives here

export const profiles = [
  { name: "Alex Morgan", initials: "AM", role: "Primary" },
  { name: "Sarah Morgan", initials: "SM", role: "Spouse" },
  { name: "Lily Morgan", initials: "LM", role: "Child" },
]

export type DocStatus = "new" | "reviewed"
export type AppType = "in-person" | "virtual"
export type MedStatus = "active" | "refill-soon"
export type NavItem =
  | "Dashboard"
  | "Documents"
  | "Appointments"
  | "Medications"
  // | "Insurance"
  // | "Vitals"

// ── Documents ──────────────────────────────────────────────────────────────
export interface Document {
  id: number
  name: string
  category: string
  date: string
  provider: string
  iconName: string
  status: DocStatus
  size: string
}

export const documentsByProfile: Document[][] = [
  // Alex
  [
    { id: 1, name: "Blood Work Results", category: "Lab Results", date: "Feb 15, 2026", provider: "LabCorp", iconName: "TestTube", status: "new", size: "1.2 MB" },
    { id: 2, name: "Annual Physical Report", category: "Visit Summary", date: "Feb 10, 2026", provider: "Dr. Rebecca Chen", iconName: "Stethoscope", status: "reviewed", size: "856 KB" },
    { id: 3, name: "COVID-19 Vaccination Record", category: "Immunizations", date: "Jan 22, 2026", provider: "CVS Pharmacy", iconName: "Syringe", status: "reviewed", size: "320 KB" },
    { id: 4, name: "Chest X-Ray Results", category: "Imaging", date: "Jan 8, 2026", provider: "Riverside Imaging", iconName: "ScanHeart", status: "new", size: "4.5 MB" },
    { id: 5, name: "Prescription - Lisinopril", category: "Prescriptions", date: "Dec 20, 2025", provider: "Dr. Rebecca Chen", iconName: "FileText", status: "reviewed", size: "128 KB" },
    { id: 6, name: "Allergy Test Results", category: "Lab Results", date: "Dec 5, 2025", provider: "Allergy Associates", iconName: "TestTube", status: "reviewed", size: "2.1 MB" },
  ],
  // Sarah
  [
    { id: 1, name: "Mammogram Results", category: "Imaging", date: "Feb 20, 2026", provider: "Riverside Imaging", iconName: "ScanHeart", status: "new", size: "3.2 MB" },
    { id: 2, name: "Blood Panel", category: "Lab Results", date: "Jan 30, 2026", provider: "LabCorp", iconName: "TestTube", status: "reviewed", size: "980 KB" },
    { id: 3, name: "OB-GYN Visit Summary", category: "Visit Summary", date: "Jan 15, 2026", provider: "Dr. Priya Nair", iconName: "Stethoscope", status: "reviewed", size: "450 KB" },
    { id: 4, name: "Flu Vaccination Record", category: "Immunizations", date: "Oct 10, 2025", provider: "CVS Pharmacy", iconName: "Syringe", status: "reviewed", size: "210 KB" },
  ],
  // Lily
  [
    { id: 1, name: "Pediatric Check-up", category: "Visit Summary", date: "Feb 5, 2026", provider: "Dr. James Liu", iconName: "Stethoscope", status: "new", size: "620 KB" },
    { id: 2, name: "MMR Vaccine Record", category: "Immunizations", date: "Jan 12, 2026", provider: "Pediatric Clinic", iconName: "Syringe", status: "reviewed", size: "180 KB" },
    { id: 3, name: "Allergy Panel", category: "Lab Results", date: "Dec 18, 2025", provider: "Allergy Associates", iconName: "TestTube", status: "reviewed", size: "750 KB" },
  ],
]

// ── Appointments ───────────────────────────────────────────────────────────
export interface Appointment {
  id: number
  title: string
  doctor: string
  date: Date
  time: string
  type: AppType
  location: string
}

export const appointmentsByProfile: Appointment[][] = [
  // Alex
  [
    { id: 1, title: "Annual Checkup", doctor: "Dr. Rebecca Chen", date: new Date(2026, 2, 2), time: "9:00 AM", type: "in-person", location: "Riverside Medical Center" },
    { id: 2, title: "Dental Cleaning", doctor: "Dr. James Park", date: new Date(2026, 2, 5), time: "2:30 PM", type: "in-person", location: "SmileCare Dental" },
    { id: 3, title: "Dermatology Follow-up", doctor: "Dr. Aisha Patel", date: new Date(2026, 2, 12), time: "11:00 AM", type: "virtual", location: "Telehealth" },
    { id: 4, title: "Eye Exam", doctor: "Dr. Michael Torres", date: new Date(2026, 2, 18), time: "3:15 PM", type: "in-person", location: "ClearVision Optometry" },
  ],
  // Sarah
  [
    { id: 1, title: "OB-GYN Follow-up", doctor: "Dr. Priya Nair", date: new Date(2026, 2, 6), time: "10:00 AM", type: "in-person", location: "Women's Health Center" },
    { id: 2, title: "Nutrition Consult", doctor: "Dr. Lisa Huang", date: new Date(2026, 2, 14), time: "1:00 PM", type: "virtual", location: "Telehealth" },
  ],
  // Lily
  [
    { id: 1, title: "Pediatric Check-up", doctor: "Dr. James Liu", date: new Date(2026, 2, 10), time: "11:30 AM", type: "in-person", location: "Pediatric Clinic" },
    { id: 2, title: "Allergy Follow-up", doctor: "Dr. Aisha Patel", date: new Date(2026, 2, 20), time: "2:00 PM", type: "virtual", location: "Telehealth" },
  ],
]

// ── Medications ────────────────────────────────────────────────────────────
export interface Medication {
  name: string
  dosage: string
  frequency: string
  refillDate: string
  status: MedStatus
}

export const medicationsByProfile: Medication[][] = [
  // Alex
  [
    { name: "Lisinopril", dosage: "10mg", frequency: "Once daily", refillDate: "Mar 15, 2026", status: "active" },
    { name: "Metformin", dosage: "500mg", frequency: "Twice daily", refillDate: "Feb 28, 2026", status: "refill-soon" },
    { name: "Vitamin D", dosage: "2000 IU", frequency: "Once daily", refillDate: "Apr 10, 2026", status: "active" },
  ],
  // Sarah
  [
    { name: "Levothyroxine", dosage: "50mcg", frequency: "Once daily", refillDate: "Mar 20, 2026", status: "active" },
    { name: "Prenatal Vitamins", dosage: "1 tablet", frequency: "Once daily", refillDate: "Mar 5, 2026", status: "refill-soon" },
  ],
  // Lily
  [
    { name: "Cetirizine", dosage: "5mg", frequency: "Once daily", refillDate: "Apr 1, 2026", status: "active" },
  ],
]

// ── Stats ──────────────────────────────────────────────────────────────────
export interface Stats {
  totalDocs: number
  upcomingAppointments: number
  nextAppointment: string
  // insuranceStatus: string
  // insuranceRenews: string
  actionsNeeded: number
}

export const statsByProfile: Stats[] = [
  { totalDocs: 24, upcomingAppointments: 4, nextAppointment: "Mar 2", /* insuranceStatus: "Active", insuranceRenews: "Aug 2026", */ actionsNeeded: 2 },
  { totalDocs: 14, upcomingAppointments: 2, nextAppointment: "Mar 6", /* insuranceStatus: "Active", insuranceRenews: "Aug 2026", */ actionsNeeded: 1 },
  { totalDocs: 8,  upcomingAppointments: 2, nextAppointment: "Mar 10", /* insuranceStatus: "Active", insuranceRenews: "Aug 2026", */ actionsNeeded: 1 },
]

// ── Recent Activity ────────────────────────────────────────────────────────
export interface Activity {
  iconName: string
  title: string
  description: string
  time: string
}

export const activityByProfile: Activity[][] = [
  [
    { iconName: "FileUp", title: "Blood work results uploaded", description: "LabCorp automatically synced new results", time: "2 hours ago" },
    { iconName: "CalendarCheck", title: "Appointment confirmed", description: "Annual checkup with Dr. Chen on Mar 2", time: "5 hours ago" },
    { iconName: "FileCheck", title: "Document reviewed", description: "You marked the prescription as reviewed", time: "1 day ago" },
    { iconName: "Stethoscope", title: "Visit summary available", description: "Dr. Chen shared your annual physical report", time: "3 days ago" },
  ],
  [
    { iconName: "FileUp", title: "Mammogram results uploaded", description: "Riverside Imaging synced new results", time: "1 hour ago" },
    { iconName: "CalendarCheck", title: "Appointment confirmed", description: "OB-GYN follow-up with Dr. Nair on Mar 6", time: "3 hours ago" },
    { iconName: "FileCheck", title: "Blood panel reviewed", description: "You marked the lab results as reviewed", time: "2 days ago" },
  ],
  [
    { iconName: "CalendarCheck", title: "Appointment confirmed", description: "Pediatric check-up on Mar 10", time: "4 hours ago" },
    { iconName: "FileUp", title: "Vaccine record uploaded", description: "MMR vaccination record added", time: "1 day ago" },
  ],
]

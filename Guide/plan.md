

# Build Remaining Modules with Mock Data (No Supabase)

Complete the ClinicOS application by building the two remaining placeholder pages (Settings, Users) and adding dental-clinic-specific enhancements -- all using local React state and mock data, zero backend dependency.

---

## 1. Settings Page (`/settings`)

A clinic configuration panel with editable fields stored in React state (localStorage persistence).

**Sections:**
- **Clinic Profile**: Name, address, phone, email, GSTIN, logo placeholder
- **Billing Defaults**: Default GST rate, currency symbol, invoice prefix
- **Working Hours**: Day-wise open/close times with toggle for each day
- **Notification Preferences**: Toggle switches for SMS, WhatsApp, Email reminders

All form fields pre-filled with mock clinic data. Save button updates local state and shows success toast.

---

## 2. Users & Staff Management (`/users`)

A staff directory with role management.

**Features:**
- Staff table: Name, role (Admin/Doctor/Receptionist), email, phone, status (Active/Inactive), joined date
- "Add Staff" dialog with form fields (name, email, role selector, phone)
- Edit/deactivate actions per row
- Role-based badge coloring
- Mock data: 5-6 staff members including the existing 3 mock users plus additional entries

---

## 3. Dental-Specific Mock Data Enhancements

Update mock data throughout to reflect dental clinic context (since the product is positioned for dental clinics):

- Rename clinic from "Sharma Health Clinic" to "Sharma Dental Clinic"
- Update services: Consultation, Root Canal, Scaling, Filling, Crown, Extraction, Implant
- Update inventory: Dental composites, impression materials, burs, gloves, anesthetics
- Update procedures in billing: dental-specific line items
- Update doctor specialties: General Dentistry, Orthodontics, Endodontics

---

## 4. Treatment Plans Module (New: `/treatments`)

A dental treatment plan tracker showing recommended vs accepted treatments per patient.

**Features:**
- Patient-wise treatment plan cards with procedures, estimated cost, status (Proposed/Accepted/In Progress/Completed)
- Summary KPIs: Total proposed value, acceptance rate, completed revenue
- Mock data: 4-5 treatment plans with multiple procedures each

---

## Technical Details

### New Files
- `src/pages/settings/ClinicSettings.tsx`
- `src/pages/users/UserManagement.tsx`
- `src/pages/treatments/TreatmentPlans.tsx`

### Files to Modify
- `src/lib/mock-data.ts` -- Add staff members, clinic settings, dental-specific data, treatment plans
- `src/App.tsx` -- Add routes for `/settings`, `/users`, `/treatments`
- `src/components/layout/AppSidebar.tsx` -- Add Treatment Plans nav item under Operations

### State Management
All data managed via `useState` with optional `localStorage` persistence for settings. No backend, no Supabase, no external APIs.


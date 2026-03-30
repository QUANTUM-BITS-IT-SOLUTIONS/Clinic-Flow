import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import Login from "./pages/Login";
import DashboardRouter from "./pages/dashboard/DashboardRouter";
import ClinicSettings from "./pages/settings/ClinicSettings";
import UserManagement from "./pages/users/UserManagement";
import TreatmentPlans from "./pages/treatments/TreatmentPlans";
import PatientRegistration from "./pages/patients/PatientRegistration";
import PatientList from "./pages/patients/PatientList";
import AppointmentBooking from "./pages/appointments/AppointmentBooking";
import BillingModule from "./pages/billing/BillingModule";
import DoctorQueue from "./pages/queue/DoctorQueue";
import AnalyticsDashboard from "./pages/analytics/AnalyticsDashboard";
import InventoryManagement from "./pages/inventory/InventoryManagement";
import ExpenseTracker from "./pages/expenses/ExpenseTracker";
import PatientLifecycle from "./pages/patients/PatientLifecycle";
import ChurnPrediction from "./pages/analytics/ChurnPrediction";
import ConversionFunnel from "./pages/analytics/ConversionFunnel";
import PerformanceHeatmaps from "./pages/analytics/PerformanceHeatmaps";
import WhatsAppAutomation from "./pages/automation/WhatsAppAutomation";
import MultiBranchDashboard from "./pages/branches/MultiBranchDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardRouter />} />
              <Route path="/patients" element={<PatientList />} />
              <Route path="/patients/register" element={<PatientRegistration />} />
              <Route path="/patients/search" element={<PatientList />} />
              <Route path="/patients/lifecycle" element={<PatientLifecycle />} />
              <Route path="/appointments" element={<AppointmentBooking />} />
              <Route path="/queue" element={<DoctorQueue />} />
              <Route path="/billing" element={<BillingModule />} />
              <Route path="/analytics" element={<AnalyticsDashboard />} />
              <Route path="/analytics/churn" element={<ChurnPrediction />} />
              <Route path="/analytics/conversions" element={<ConversionFunnel />} />
              <Route path="/analytics/heatmaps" element={<PerformanceHeatmaps />} />
              <Route path="/inventory" element={<InventoryManagement />} />
              <Route path="/expenses" element={<ExpenseTracker />} />
              <Route path="/automation" element={<WhatsAppAutomation />} />
              <Route path="/branches" element={<MultiBranchDashboard />} />
              <Route path="/treatments" element={<TreatmentPlans />} />
              <Route path="/settings" element={<ClinicSettings />} />
              <Route path="/users" element={<UserManagement />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

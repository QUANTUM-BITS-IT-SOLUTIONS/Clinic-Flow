import { useAuth } from "@/contexts/AuthContext";
import AdminDashboard from "./AdminDashboard";
import DoctorDashboard from "./DoctorDashboard";
import ReceptionistDashboard from "./ReceptionistDashboard";

export default function DashboardRouter() {
  const { user } = useAuth();

  switch (user?.role) {
    case "doctor":
      return <DoctorDashboard />;
    case "receptionist":
      return <ReceptionistDashboard />;
    default:
      return <AdminDashboard />;
  }
}

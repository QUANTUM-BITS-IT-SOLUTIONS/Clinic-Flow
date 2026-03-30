import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockStats, mockQueue, mockPatients } from "@/lib/mock-data";
import { UserPlus, CalendarDays, Receipt, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ReceptionistDashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Reception</h1>
        <p className="text-sm text-muted-foreground">Quick actions and today's overview</p>
      </div>

      {/* Quick Action Buttons */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Button
          variant="outline"
          className="h-20 flex-col gap-2 text-base"
          onClick={() => navigate("/patients/register")}
        >
          <UserPlus className="h-6 w-6 text-primary" />
          Register Patient
        </Button>
        <Button
          variant="outline"
          className="h-20 flex-col gap-2 text-base"
          onClick={() => navigate("/appointments")}
        >
          <CalendarDays className="h-6 w-6 text-primary" />
          Book Appointment
        </Button>
        <Button
          variant="outline"
          className="h-20 flex-col gap-2 text-base"
          onClick={() => navigate("/billing")}
        >
          <Receipt className="h-6 w-6 text-primary" />
          Create Bill
        </Button>
        <Button
          variant="outline"
          className="h-20 flex-col gap-2 text-base"
          onClick={() => navigate("/patients")}
        >
          <Users className="h-6 w-6 text-primary" />
          Patient List
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{mockStats.patientsToday}</p>
            <p className="text-xs text-muted-foreground">Patients Today</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{mockStats.appointmentsToday}</p>
            <p className="text-xs text-muted-foreground">Appointments</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{mockStats.pendingBills}</p>
            <p className="text-xs text-muted-foreground">Pending Bills</p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Queue */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Today's Queue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {mockQueue.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-semibold">
                    {item.tokenNo}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.patient.name}</p>
                    <p className="text-xs text-muted-foreground">{item.patient.patientId} • {item.appointmentTime}</p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={
                    item.status === "completed" ? "bg-success text-success-foreground border-success" :
                    item.status === "in-consultation" ? "bg-primary text-primary-foreground border-primary" : ""
                  }
                >
                  {item.status === "in-consultation" ? "In Consult" : item.status === "completed" ? "Done" : "Waiting"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockStats, mockQueue } from "@/lib/mock-data";
import { Users, IndianRupee, CalendarCheck, AlertTriangle, TrendingUp, Repeat } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const statCards = [
  { label: "Patients Today", value: mockStats.patientsToday, icon: Users, color: "text-primary" },
  { label: "Revenue Today", value: `₹${mockStats.revenue.toLocaleString("en-IN")}`, icon: IndianRupee, color: "text-success" },
  { label: "Appointments", value: mockStats.appointmentsToday, icon: CalendarCheck, color: "text-primary" },
  { label: "Pending Follow-ups", value: mockStats.pendingFollowUps, icon: AlertTriangle, color: "text-warning" },
];

const insightCards = [
  { label: "Avg Revenue / Patient", value: `₹${mockStats.avgRevenuePerPatient}`, icon: TrendingUp },
  { label: "Repeat Patient Rate", value: `${mockStats.repeatPatientRate}%`, icon: Repeat },
  { label: "Pending Bills", value: mockStats.pendingBills, icon: IndianRupee },
  { label: "Completed Today", value: mockStats.completedConsultations, icon: CalendarCheck },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Today's performance overview</p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-muted ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Insights */}
      <div>
        <h2 className="mb-3 text-sm font-medium text-muted-foreground uppercase tracking-wide">Revenue Insights</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {insightCards.map((card) => (
            <Card key={card.label}>
              <CardContent className="flex items-center gap-3 p-4">
                <card.icon className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-lg font-semibold text-foreground">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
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
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                    {item.tokenNo}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.patient.name}</p>
                    <p className="text-xs text-muted-foreground">{item.patient.patientId} • {item.appointmentTime}</p>
                  </div>
                </div>
                <Badge
                  variant={item.status === "completed" ? "default" : item.status === "in-consultation" ? "secondary" : "outline"}
                  className={
                    item.status === "completed" ? "bg-success text-success-foreground" :
                    item.status === "in-consultation" ? "bg-primary text-primary-foreground" : ""
                  }
                >
                  {item.status === "in-consultation" ? "In Consultation" : item.status === "completed" ? "Completed" : "Waiting"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

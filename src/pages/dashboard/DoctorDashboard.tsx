import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockQueue } from "@/lib/mock-data";
import { Stethoscope } from "lucide-react";

export default function DoctorDashboard() {
  const activeQueue = mockQueue.filter((q) => q.status !== "completed");
  const completed = mockQueue.filter((q) => q.status === "completed");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">My Queue</h1>
        <p className="text-sm text-muted-foreground">
          {activeQueue.length} patients waiting • {completed.length} completed today
        </p>
      </div>

      <div className="space-y-3">
        {mockQueue.map((item) => (
          <Card key={item.id} className={item.status === "in-consultation" ? "border-primary" : ""}>
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-base font-bold text-foreground">
                  {item.tokenNo}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.patient.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.patient.age}y {item.patient.gender} • {item.patient.bloodGroup} • {item.appointmentTime}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {item.status === "waiting" && (
                  <Button size="sm" className="h-9 gap-1.5">
                    <Stethoscope className="h-3.5 w-3.5" />
                    Start Consultation
                  </Button>
                )}
                {item.status === "in-consultation" && (
                  <Badge className="bg-primary text-primary-foreground">In Progress</Badge>
                )}
                {item.status === "completed" && (
                  <Badge className="bg-success text-success-foreground">Done</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

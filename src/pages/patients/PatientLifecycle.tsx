import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockLifecycleData, mockLifecycleFunnel, type LifecycleStage } from "@/lib/mock-data-performance";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { User, Clock, IndianRupee, TrendingDown } from "lucide-react";

const stageConfig: Record<LifecycleStage, { label: string; color: string; badgeClass: string }> = {
  "first-visit": { label: "First Visit", color: "hsl(217, 91%, 60%)", badgeClass: "bg-primary/10 text-primary border-primary/20" },
  diagnosis: { label: "Diagnosis", color: "hsl(200, 80%, 55%)", badgeClass: "bg-blue-100 text-blue-700 border-blue-200" },
  treatment: { label: "Treatment", color: "hsl(142, 71%, 45%)", badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  "follow-up": { label: "Follow-up", color: "hsl(38, 92%, 50%)", badgeClass: "bg-amber-100 text-amber-700 border-amber-200" },
  retained: { label: "Retained", color: "hsl(270, 60%, 55%)", badgeClass: "bg-purple-100 text-purple-700 border-purple-200" },
  churned: { label: "Churned", color: "hsl(0, 84%, 60%)", badgeClass: "bg-destructive/10 text-destructive border-destructive/20" },
};

export default function PatientLifecycle() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Patient Lifecycle</h1>
        <p className="text-sm text-muted-foreground">Track patient journey from first visit to retention</p>
      </div>

      {/* Funnel Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Lifecycle Funnel — Last 6 Months</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockLifecycleFunnel} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" fontSize={12} />
                <YAxis dataKey="stage" type="category" fontSize={12} width={80} />
                <Tooltip formatter={(v: number) => [v, "Patients"]} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={32}>
                  {mockLifecycleFunnel.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingDown className="h-4 w-4 text-destructive" />
            <span>40% retention rate — 72 patients lost across funnel stages</span>
          </div>
        </CardContent>
      </Card>

      {/* Patient Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockLifecycleData.map((item) => {
          const config = stageConfig[item.stage];
          return (
            <Card key={item.patient.id} className="relative overflow-hidden">
              <div className="absolute top-0 left-0 h-1 w-full" style={{ backgroundColor: config.color }} />
              <CardContent className="pt-5 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.patient.name}</p>
                      <p className="text-xs text-muted-foreground">{item.patient.patientId}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={config.badgeClass}>{config.label}</Badge>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-lg font-bold text-foreground">{item.totalVisits}</p>
                    <p className="text-[10px] text-muted-foreground">Total Visits</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">₹{(item.totalRevenue / 1000).toFixed(1)}k</p>
                    <p className="text-[10px] text-muted-foreground">Revenue</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">{item.daysSinceLastVisit}d</p>
                    <p className="text-[10px] text-muted-foreground">Since Visit</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>First visit: {item.firstVisitDate}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

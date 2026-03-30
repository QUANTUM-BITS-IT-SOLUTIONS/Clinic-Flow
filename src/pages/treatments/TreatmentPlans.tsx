import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { mockTreatmentPlans } from "@/lib/mock-data-dental";
import { ClipboardList, IndianRupee, TrendingUp, CheckCircle2 } from "lucide-react";

const statusColor: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  Proposed: "outline",
  Accepted: "secondary",
  "In Progress": "default",
  Completed: "default",
};

export default function TreatmentPlans() {
  const plans = mockTreatmentPlans;
  const totalProposed = plans.reduce((s, p) => s + p.procedures.reduce((a, pr) => a + pr.cost, 0), 0);
  const acceptedPlans = plans.filter(p => p.status !== "Proposed");
  const acceptedValue = acceptedPlans.reduce((s, p) => s + p.procedures.reduce((a, pr) => a + pr.cost, 0), 0);
  const completedValue = plans.filter(p => p.status === "Completed").reduce((s, p) => s + p.procedures.reduce((a, pr) => a + pr.cost, 0), 0);
  const acceptanceRate = Math.round((acceptedPlans.length / plans.length) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Treatment Plans</h1>
        <p className="text-muted-foreground text-sm">Track recommended vs accepted dental treatments</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Proposed", value: `₹${(totalProposed / 1000).toFixed(0)}K`, icon: ClipboardList, sub: `${plans.length} plans` },
          { label: "Accepted Value", value: `₹${(acceptedValue / 1000).toFixed(0)}K`, icon: TrendingUp, sub: `${acceptedPlans.length} plans` },
          { label: "Completed Revenue", value: `₹${(completedValue / 1000).toFixed(0)}K`, icon: IndianRupee, sub: "Collected" },
          { label: "Acceptance Rate", value: `${acceptanceRate}%`, icon: CheckCircle2, sub: "Plan conversion" },
        ].map(kpi => (
          <Card key={kpi.label}>
            <CardContent className="p-4 flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <kpi.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{kpi.label}</p>
                <p className="text-xl font-bold text-foreground">{kpi.value}</p>
                <p className="text-[10px] text-muted-foreground">{kpi.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Plan Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {plans.map(plan => {
          const total = plan.procedures.reduce((a, p) => a + p.cost, 0);
          const doneCount = plan.procedures.filter(p => p.status === "Done").length;
          const progress = Math.round((doneCount / plan.procedures.length) * 100);

          return (
            <Card key={plan.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">{plan.patientName}</CardTitle>
                    <p className="text-xs text-muted-foreground">{plan.patientId} • {plan.doctor} • {plan.createdDate}</p>
                  </div>
                  <Badge variant={statusColor[plan.status]}>{plan.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  {plan.procedures.map((proc, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${proc.status === "Done" ? "bg-green-500" : proc.status === "In Progress" ? "bg-yellow-500" : "bg-muted-foreground/30"}`} />
                        <span className="text-foreground">{proc.name}</span>
                        {proc.tooth && <span className="text-xs text-muted-foreground">({proc.tooth})</span>}
                      </div>
                      <span className="text-muted-foreground font-medium">₹{proc.cost.toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Progress value={progress} className="w-24 h-1.5" />
                    <span className="text-xs text-muted-foreground">{doneCount}/{plan.procedures.length}</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">₹{total.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

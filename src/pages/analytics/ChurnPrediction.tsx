import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockChurnPredictions, mockChurnDistribution, type ChurnRisk } from "@/lib/mock-data-performance";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { AlertTriangle, Send, ShieldAlert, ShieldCheck, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const riskConfig: Record<ChurnRisk, { label: string; icon: typeof AlertTriangle; badgeClass: string }> = {
  high: { label: "High", icon: ShieldAlert, badgeClass: "bg-destructive/10 text-destructive border-destructive/20" },
  medium: { label: "Medium", icon: Shield, badgeClass: "bg-amber-100 text-amber-700 border-amber-200" },
  low: { label: "Low", icon: ShieldCheck, badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200" },
};

export default function ChurnPrediction() {
  const { toast } = useToast();

  const sendReminder = (name: string) => {
    toast({ title: "Reminder Sent", description: `WhatsApp reminder sent to ${name}` });
  };

  const highCount = mockChurnPredictions.filter(p => p.riskLevel === "high").length;
  const medCount = mockChurnPredictions.filter(p => p.riskLevel === "medium").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">AI Churn Prediction</h1>
        <p className="text-sm text-muted-foreground">Identify patients at risk of not returning</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "High Risk", count: highCount, color: "text-destructive", bg: "bg-destructive/10" },
          { label: "Medium Risk", count: medCount, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Low Risk", count: mockChurnPredictions.length - highCount - medCount, color: "text-emerald-600", bg: "bg-emerald-50" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-4 pt-6">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.bg}`}>
                <AlertTriangle className={`h-6 w-6 ${s.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{s.count}</p>
                <p className="text-sm text-muted-foreground">{s.label} Patients</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Distribution Chart */}
        <Card>
          <CardHeader><CardTitle className="text-base">Risk Distribution</CardTitle></CardHeader>
          <CardContent>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={mockChurnDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4}>
                    {mockChurnDistribution.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-1">
              {mockChurnDistribution.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-muted-foreground">{d.name}</span>
                  </div>
                  <span className="font-medium text-foreground">{d.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Patient Table */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">At-Risk Patients</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Risk</TableHead>
                  <TableHead className="hidden md:table-cell">Factors</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockChurnPredictions.sort((a, b) => b.riskScore - a.riskScore).map((p) => {
                  const rc = riskConfig[p.riskLevel];
                  return (
                    <TableRow key={p.patient.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-foreground text-sm">{p.patient.name}</p>
                          <p className="text-xs text-muted-foreground">Last: {p.lastVisit}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={rc.badgeClass}>{rc.label}</Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="space-y-0.5">
                          {p.factors.slice(0, 2).map((f, i) => (
                            <p key={i} className="text-xs text-muted-foreground">• {f}</p>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-bold text-foreground">{p.riskScore}%</span>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline" className="gap-1.5" onClick={() => sendReminder(p.patient.name)}>
                          <Send className="h-3 w-3" /> Remind
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockConversionFunnel, mockDoctorConversions } from "@/lib/mock-data-performance";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, FunnelChart, Funnel, Cell, LabelList } from "recharts";
import { TrendingDown, IndianRupee, ArrowDown } from "lucide-react";

const funnelColors = ["hsl(217, 91%, 60%)", "hsl(200, 80%, 55%)", "hsl(142, 71%, 45%)", "hsl(38, 92%, 50%)", "hsl(270, 60%, 55%)"];

export default function ConversionFunnel() {
  const totalLost = mockConversionFunnel.reduce((s, c) => s + c.dropOffRevenue, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Treatment Conversion Funnel</h1>
        <p className="text-sm text-muted-foreground">Track consultations-to-payment conversion rates</p>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-foreground">{((mockConversionFunnel[4].count / mockConversionFunnel[0].count) * 100).toFixed(0)}%</p>
            <p className="text-sm text-muted-foreground">Overall Conversion</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-destructive">₹{(totalLost / 1000).toFixed(0)}k</p>
            <p className="text-sm text-muted-foreground">Revenue Lost in Funnel</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-foreground">{mockConversionFunnel[0].count - mockConversionFunnel[4].count}</p>
            <p className="text-sm text-muted-foreground">Patients Dropped Off</p>
          </CardContent>
        </Card>
      </div>

      {/* Visual Funnel */}
      <Card>
        <CardHeader><CardTitle className="text-base">Conversion Funnel</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-2">
            {mockConversionFunnel.map((stage, i) => {
              const widthPercent = (stage.count / mockConversionFunnel[0].count) * 100;
              return (
                <div key={stage.stage}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium text-foreground">{stage.stage}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground">{stage.count} patients</span>
                      {stage.dropOff > 0 && (
                        <span className="flex items-center gap-0.5 text-xs text-destructive">
                          <ArrowDown className="h-3 w-3" />-{stage.dropOff} (₹{(stage.dropOffRevenue / 1000).toFixed(0)}k lost)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="h-8 rounded-md bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-md transition-all"
                      style={{ width: `${widthPercent}%`, backgroundColor: funnelColors[i] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Doctor Conversion Table */}
      <Card>
        <CardHeader><CardTitle className="text-base">Doctor-wise Conversion</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor</TableHead>
                <TableHead>Consultations</TableHead>
                <TableHead>Converted</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockDoctorConversions.map((d) => (
                <TableRow key={d.name}>
                  <TableCell className="font-medium text-foreground">{d.name}</TableCell>
                  <TableCell>{d.consultations}</TableCell>
                  <TableCell>{d.converted}</TableCell>
                  <TableCell>
                    <span className={`font-bold ${d.conversionRate >= 75 ? "text-emerald-600" : "text-amber-600"}`}>
                      {d.conversionRate}%
                    </span>
                  </TableCell>
                  <TableCell>₹{d.revenue.toLocaleString("en-IN")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

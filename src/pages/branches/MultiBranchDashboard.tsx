import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockBranches, mockBranchComparison } from "@/lib/mock-data-performance";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Building2, TrendingUp, TrendingDown, Minus, MapPin, Star, Users } from "lucide-react";

const trendIcon = { up: TrendingUp, down: TrendingDown, stable: Minus };
const trendColor = { up: "text-emerald-600", down: "text-destructive", stable: "text-muted-foreground" };

export default function MultiBranchDashboard() {
  const totalRevenue = mockBranches.reduce((s, b) => s + b.revenue, 0);
  const totalPatients = mockBranches.reduce((s, b) => s + b.patients, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Multi-Branch Overview</h1>
        <p className="text-sm text-muted-foreground">Performance across all clinic locations</p>
      </div>

      {/* Aggregate KPIs */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mockBranches.length}</p>
              <p className="text-sm text-muted-foreground">Active Branches</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
              <TrendingUp className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">₹{(totalRevenue / 100000).toFixed(1)}L</p>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50">
              <Users className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{totalPatients}</p>
              <p className="text-sm text-muted-foreground">Total Patients</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Branch Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {mockBranches.map((b) => {
          const TIcon = trendIcon[b.trend];
          return (
            <Card key={b.id}>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-foreground text-sm">{b.name}</p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                      <MapPin className="h-3 w-3" />{b.location}
                    </p>
                  </div>
                  <TIcon className={`h-4 w-4 ${trendColor[b.trend]}`} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-lg font-bold text-foreground">₹{(b.revenue / 1000).toFixed(0)}k</p>
                    <p className="text-[10px] text-muted-foreground">Revenue</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">{b.patients}</p>
                    <p className="text-[10px] text-muted-foreground">Patients</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">{b.occupancy}%</p>
                    <p className="text-[10px] text-muted-foreground">Occupancy</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                    <p className="text-lg font-bold text-foreground">{b.rating}</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">{b.doctors} doctors • Managed by {b.manager}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Comparison Chart */}
      <Card>
        <CardHeader><CardTitle className="text-base">Branch Comparison</CardTitle></CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockBranchComparison}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis yAxisId="left" fontSize={12} tickFormatter={(v) => `₹${v / 1000}k`} />
                <YAxis yAxisId="right" orientation="right" fontSize={12} />
                <Tooltip formatter={(value: number, name: string) => [name === "revenue" ? `₹${value.toLocaleString("en-IN")}` : value, name === "revenue" ? "Revenue" : "Patients"]} />
                <Legend />
                <Bar yAxisId="left" dataKey="revenue" fill="hsl(217, 91%, 60%)" name="Revenue" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="patients" fill="hsl(142, 71%, 45%)" name="Patients" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

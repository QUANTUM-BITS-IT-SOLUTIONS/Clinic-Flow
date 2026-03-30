import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockHeatmapData, heatmapDays, heatmapHours } from "@/lib/mock-data-performance";

function getColor(value: number, max: number, mode: "patients" | "revenue") {
  const intensity = Math.round((value / max) * 4);
  if (mode === "patients") {
    const colors = ["hsl(217, 91%, 95%)", "hsl(217, 91%, 82%)", "hsl(217, 91%, 68%)", "hsl(217, 91%, 55%)", "hsl(217, 91%, 42%)"];
    return colors[intensity] || colors[0];
  }
  const colors = ["hsl(142, 71%, 92%)", "hsl(142, 71%, 78%)", "hsl(142, 71%, 62%)", "hsl(142, 71%, 48%)", "hsl(142, 71%, 35%)"];
  return colors[intensity] || colors[0];
}

export default function PerformanceHeatmaps() {
  const [mode, setMode] = useState<"patients" | "revenue">("patients");
  const maxPatients = Math.max(...mockHeatmapData.map(c => c.patients));
  const maxRevenue = Math.max(...mockHeatmapData.map(c => c.revenue));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Performance Heatmaps</h1>
        <p className="text-sm text-muted-foreground">Visualize clinic activity patterns by day and hour</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Weekly Activity</CardTitle>
          <Tabs value={mode} onValueChange={(v) => setMode(v as "patients" | "revenue")}>
            <TabsList className="h-8">
              <TabsTrigger value="patients" className="text-xs px-3 h-7">Patients</TabsTrigger>
              <TabsTrigger value="revenue" className="text-xs px-3 h-7">Revenue</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            {/* Header row */}
            <div className="grid gap-1.5" style={{ gridTemplateColumns: `60px repeat(${heatmapHours.length}, 1fr)` }}>
              <div />
              {heatmapHours.map((h) => (
                <div key={h} className="text-center text-xs font-medium text-muted-foreground py-1">{h}</div>
              ))}

              {heatmapDays.map((day) => (
                <>
                  <div key={`label-${day}`} className="flex items-center text-xs font-medium text-muted-foreground">{day}</div>
                  {heatmapHours.map((hour) => {
                    const cell = mockHeatmapData.find(c => c.day === day && c.hour === hour)!;
                    const value = mode === "patients" ? cell.patients : cell.revenue;
                    const max = mode === "patients" ? maxPatients : maxRevenue;
                    return (
                      <div
                        key={`${day}-${hour}`}
                        className="flex items-center justify-center rounded-md text-xs font-medium h-10 cursor-default transition-colors"
                        style={{ backgroundColor: getColor(value, max, mode), color: value / max > 0.5 ? "white" : "hsl(215, 25%, 27%)" }}
                        title={`${day} ${hour}: ${mode === "patients" ? `${value} patients` : `₹${value.toLocaleString("en-IN")}`}`}
                      >
                        {mode === "patients" ? value : `₹${(value / 1000).toFixed(1)}k`}
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted-foreground">
            <span>Low</span>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-4 w-6 rounded"
                style={{ backgroundColor: getColor((i / 4) * (mode === "patients" ? maxPatients : maxRevenue), mode === "patients" ? maxPatients : maxRevenue, mode) }}
              />
            ))}
            <span>High</span>
          </div>

          <div className="mt-4 rounded-lg bg-muted/50 p-3">
            <p className="text-sm font-medium text-foreground">💡 Insight</p>
            <p className="text-xs text-muted-foreground mt-1">
              Saturday mornings (10-11 AM) show peak demand with 8-9 patients/hour. Consider adding a doctor for Saturday shifts.
              Friday afternoons are underutilized — ideal for scheduling follow-ups.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

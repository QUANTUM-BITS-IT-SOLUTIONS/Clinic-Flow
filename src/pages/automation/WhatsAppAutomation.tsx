import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockCampaigns, type CampaignStatus } from "@/lib/mock-data-performance";
import { MessageSquare, Play, Pause, Plus, Send, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const statusConfig: Record<CampaignStatus, { label: string; badgeClass: string }> = {
  active: { label: "Active", badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  paused: { label: "Paused", badgeClass: "bg-amber-100 text-amber-700 border-amber-200" },
  draft: { label: "Draft", badgeClass: "bg-muted text-muted-foreground border-border" },
};

export default function WhatsAppAutomation() {
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const totalSent = mockCampaigns.reduce((s, c) => s + c.sentCount, 0);
  const avgResponse = Math.round(mockCampaigns.filter(c => c.sentCount > 0).reduce((s, c) => s + c.responseRate, 0) / mockCampaigns.filter(c => c.sentCount > 0).length);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">WhatsApp Automation</h1>
          <p className="text-sm text-muted-foreground">Automated patient engagement campaigns</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" /> New Campaign</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create Campaign</DialogTitle></DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label>Campaign Name</Label>
                <Input placeholder="e.g., Monthly Checkup Reminder" />
              </div>
              <div className="space-y-1.5">
                <Label>Message Template</Label>
                <Textarea
                  rows={4}
                  placeholder="Hi {patient_name}, ..."
                  className="text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  Variables: {"{patient_name}"}, {"{doctor_name}"}, {"{date}"}, {"{clinic_name}"}, {"{amount}"}
                </p>
              </div>
              <Button className="w-full" onClick={() => toast({ title: "Campaign Created", description: "Draft campaign saved successfully" })}>
                Save as Draft
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Send className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{totalSent}</p>
              <p className="text-sm text-muted-foreground">Messages Sent</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
              <MessageSquare className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{avgResponse}%</p>
              <p className="text-sm text-muted-foreground">Avg Response Rate</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50">
              <Play className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mockCampaigns.filter(c => c.status === "active").length}</p>
              <p className="text-sm text-muted-foreground">Active Campaigns</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaign Table */}
      <Card>
        <CardHeader><CardTitle className="text-base">Campaigns</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Sent</TableHead>
                <TableHead>Response</TableHead>
                <TableHead>Last Run</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockCampaigns.map((c) => {
                const sc = statusConfig[c.status];
                return (
                  <TableRow key={c.id}>
                    <TableCell>
                      <p className="font-medium text-foreground text-sm">{c.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{c.type.replace("-", " ")}</p>
                    </TableCell>
                    <TableCell><Badge variant="outline" className={sc.badgeClass}>{sc.label}</Badge></TableCell>
                    <TableCell className="text-sm">{c.sentCount}</TableCell>
                    <TableCell className="text-sm">{c.responseRate > 0 ? `${c.responseRate}%` : "—"}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{c.lastRun}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="icon" variant="ghost" className="h-8 w-8"><Eye className="h-3.5 w-3.5" /></Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader><DialogTitle>{c.name} — Template</DialogTitle></DialogHeader>
                            <div className="rounded-lg border bg-muted/30 p-4 text-sm text-foreground whitespace-pre-wrap">{c.template}</div>
                          </DialogContent>
                        </Dialog>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => toast({ title: c.status === "active" ? "Campaign Paused" : "Campaign Activated", description: c.name })}
                        >
                          {c.status === "active" ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

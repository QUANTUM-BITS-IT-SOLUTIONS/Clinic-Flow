import { useState } from "react";
import { mockQueue, mockPatients, mockVisitHistory, QueueItem, PrescriptionItem } from "@/lib/mock-data";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Stethoscope, Play, CheckCircle2, SkipForward, User, Clock,
  Plus, Trash2, Printer, FileText, AlertTriangle, Pill
} from "lucide-react";

const COMMON_DRUGS = [
  "Paracetamol 500mg", "Amoxicillin 250mg", "Cetirizine 10mg", "Azithromycin 500mg",
  "Metformin 500mg", "Amlodipine 5mg", "Omeprazole 20mg", "Ibuprofen 400mg",
  "Pantoprazole 40mg", "Dolo 650mg",
];

const FREQUENCIES = ["Once daily", "Twice daily", "3 times/day", "4 times/day", "Once at night", "As needed", "Before meals", "After meals"];
const DURATIONS = ["3 days", "5 days", "7 days", "10 days", "14 days", "30 days"];

export default function DoctorQueue() {
  const [queue, setQueue] = useState<QueueItem[]>([...mockQueue]);
  const [selectedPatient, setSelectedPatient] = useState<QueueItem | null>(null);
  const [showConsultation, setShowConsultation] = useState(false);
  const [diagnosis, setDiagnosis] = useState("");
  const [consultNotes, setConsultNotes] = useState("");
  const [prescription, setPrescription] = useState<PrescriptionItem[]>([]);
  const [newDrug, setNewDrug] = useState("");
  const [newDosage, setNewDosage] = useState("1 tab");
  const [newFrequency, setNewFrequency] = useState("");
  const [newDuration, setNewDuration] = useState("");
  const [newDrugNotes, setNewDrugNotes] = useState("");

  const waiting = queue.filter((q) => q.status === "waiting");
  const inConsultation = queue.find((q) => q.status === "in-consultation");
  const completed = queue.filter((q) => q.status === "completed");

  const startConsultation = (item: QueueItem) => {
    setQueue(queue.map((q) =>
      q.id === item.id ? { ...q, status: "in-consultation" as const } :
      q.status === "in-consultation" ? { ...q, status: "waiting" as const } : q
    ));
    setSelectedPatient(item);
    setShowConsultation(true);
    setDiagnosis("");
    setConsultNotes("");
    setPrescription([]);
    toast({ title: "Consultation Started", description: `Token #${item.tokenNo} — ${item.patient.name}` });
  };

  const completeConsultation = () => {
    if (!selectedPatient) return;
    setQueue(queue.map((q) =>
      q.id === selectedPatient.id ? { ...q, status: "completed" as const } : q
    ));
    setShowConsultation(false);
    setSelectedPatient(null);
    toast({ title: "Consultation Completed", description: `Patient sent to billing` });
  };

  const skipPatient = (item: QueueItem) => {
    const reordered = queue.filter((q) => q.id !== item.id);
    reordered.push({ ...item, tokenNo: queue.length + 1 });
    setQueue(reordered);
    toast({ title: "Patient Skipped", description: `${item.patient.name} moved to end of queue` });
  };

  const addPrescriptionItem = () => {
    if (!newDrug || !newFrequency || !newDuration) {
      toast({ title: "Fill all drug fields", variant: "destructive" });
      return;
    }
    setPrescription([...prescription, {
      drug: newDrug, dosage: newDosage, frequency: newFrequency,
      duration: newDuration, notes: newDrugNotes || undefined,
    }]);
    setNewDrug("");
    setNewDosage("1 tab");
    setNewFrequency("");
    setNewDuration("");
    setNewDrugNotes("");
  };

  const removePrescriptionItem = (index: number) => {
    setPrescription(prescription.filter((_, i) => i !== index));
  };

  const patientHistory = selectedPatient
    ? mockVisitHistory[selectedPatient.patient.patientId] || []
    : [];

  const statusBadge = (status: QueueItem["status"]) => {
    switch (status) {
      case "waiting": return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" /> Waiting</Badge>;
      case "in-consultation": return <Badge className="gap-1 bg-primary"><Stethoscope className="h-3 w-3" /> In Consultation</Badge>;
      case "completed": return <Badge variant="secondary" className="gap-1"><CheckCircle2 className="h-3 w-3" /> Completed</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Stethoscope className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Doctor's Queue</h1>
          <p className="text-sm text-muted-foreground">
            {waiting.length} waiting · {completed.length} completed today
          </p>
        </div>
      </div>

      {/* Current Patient */}
      {inConsultation && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                  {inConsultation.tokenNo}
                </div>
                <div>
                  <p className="font-semibold">{inConsultation.patient.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {inConsultation.patient.patientId} · {inConsultation.chiefComplaint}
                  </p>
                </div>
              </div>
              <Button onClick={() => { setSelectedPatient(inConsultation); setShowConsultation(true); }} className="gap-2">
                <FileText className="h-4 w-4" /> Open Consultation
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Waiting */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" /> Waiting ({waiting.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {waiting.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No patients waiting</p>
            ) : waiting.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground font-semibold text-sm">
                  {item.tokenNo}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{item.patient.name}</p>
                  <p className="text-xs text-muted-foreground">{item.appointmentTime} · {item.chiefComplaint}</p>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" className="h-8 gap-1" onClick={() => startConsultation(item)}>
                    <Play className="h-3 w-3" /> Start
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8" onClick={() => skipPatient(item)}>
                    <SkipForward className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Completed */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" /> Completed ({completed.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {completed.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No consultations completed yet</p>
            ) : completed.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg border bg-muted/30">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-semibold text-sm">
                  {item.tokenNo}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.patient.name}</p>
                  <p className="text-xs text-muted-foreground">{item.appointmentTime} · {item.chiefComplaint}</p>
                </div>
                {statusBadge(item.status)}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Consultation Dialog */}
      <Dialog open={showConsultation} onOpenChange={setShowConsultation}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedPatient && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" /> {selectedPatient.patient.name}
                </DialogTitle>
                <DialogDescription>
                  {selectedPatient.patient.patientId} · {selectedPatient.patient.age}y {selectedPatient.patient.gender} · {selectedPatient.patient.bloodGroup}
                  {selectedPatient.patient.allergies && (
                    <span className="ml-2 text-destructive font-medium">
                      <AlertTriangle className="h-3 w-3 inline mr-1" />Allergy: {selectedPatient.patient.allergies}
                    </span>
                  )}
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="prescribe">
                <TabsList>
                  <TabsTrigger value="prescribe" className="gap-1.5"><Pill className="h-3.5 w-3.5" /> Prescribe</TabsTrigger>
                  <TabsTrigger value="history" className="gap-1.5"><FileText className="h-3.5 w-3.5" /> History</TabsTrigger>
                </TabsList>

                <TabsContent value="prescribe" className="space-y-4 mt-4">
                  {/* Chief Complaint & Diagnosis */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Chief Complaint</label>
                      <Input value={selectedPatient.chiefComplaint || ""} readOnly className="bg-muted/50" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Diagnosis *</label>
                      <Input value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="e.g. Viral fever" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-1 block">Notes</label>
                    <Textarea value={consultNotes} onChange={(e) => setConsultNotes(e.target.value)} placeholder="Consultation notes..." rows={2} />
                  </div>

                  <Separator />

                  {/* Prescription Builder */}
                  <div>
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-1.5">
                      <Pill className="h-4 w-4" /> Prescription
                    </h4>

                    {prescription.length > 0 && (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Drug</TableHead>
                            <TableHead>Dosage</TableHead>
                            <TableHead>Frequency</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead className="w-[40px]" />
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {prescription.map((item, i) => (
                            <TableRow key={i}>
                              <TableCell className="font-medium text-sm">{item.drug}</TableCell>
                              <TableCell className="text-sm">{item.dosage}</TableCell>
                              <TableCell className="text-sm">{item.frequency}</TableCell>
                              <TableCell className="text-sm">{item.duration}</TableCell>
                              <TableCell>
                                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removePrescriptionItem(i)}>
                                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}

                    <div className="grid grid-cols-5 gap-2 mt-3">
                      <Select value={newDrug} onValueChange={setNewDrug}>
                        <SelectTrigger className="text-xs h-9"><SelectValue placeholder="Drug" /></SelectTrigger>
                        <SelectContent>
                          {COMMON_DRUGS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Input value={newDosage} onChange={(e) => setNewDosage(e.target.value)} placeholder="Dosage" className="h-9 text-xs" />
                      <Select value={newFrequency} onValueChange={setNewFrequency}>
                        <SelectTrigger className="text-xs h-9"><SelectValue placeholder="Frequency" /></SelectTrigger>
                        <SelectContent>
                          {FREQUENCIES.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Select value={newDuration} onValueChange={setNewDuration}>
                        <SelectTrigger className="text-xs h-9"><SelectValue placeholder="Duration" /></SelectTrigger>
                        <SelectContent>
                          {DURATIONS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Button size="sm" className="h-9 gap-1" onClick={addPrescriptionItem}>
                        <Plus className="h-3.5 w-3.5" /> Add
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1 gap-2" onClick={completeConsultation}>
                      <CheckCircle2 className="h-4 w-4" /> Complete & Send to Billing
                    </Button>
                    <Button variant="outline" className="gap-2" onClick={() => toast({ title: "Prescription printed" })}>
                      <Printer className="h-4 w-4" /> Print Rx
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="history" className="mt-4">
                  {patientHistory.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">No previous visits on record</p>
                  ) : (
                    <div className="space-y-4">
                      {patientHistory.map((visit) => (
                        <Card key={visit.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="text-sm">
                                <span className="font-semibold">{visit.date}</span>
                                <span className="text-muted-foreground"> · {visit.doctor}</span>
                              </div>
                              <Badge variant="outline">₹{visit.billAmount}</Badge>
                            </div>
                            <p className="text-sm font-medium mb-2">Dx: {visit.diagnosis}</p>
                            <div className="space-y-1">
                              {visit.prescription.map((rx, i) => (
                                <p key={i} className="text-xs text-muted-foreground">
                                  💊 {rx.drug} — {rx.dosage}, {rx.frequency}, {rx.duration}
                                  {rx.notes && <span className="italic"> ({rx.notes})</span>}
                                </p>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { useState, useMemo } from "react";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { mockPatients, mockQueue } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { CalendarIcon, CalendarDays, Clock, UserPlus, Zap, Check, Search } from "lucide-react";

const DOCTORS = [
  { id: "doc-1", name: "Dr. Priya Patel", speciality: "General" },
  { id: "doc-2", name: "Dr. Suresh Iyer", speciality: "Ortho" },
  { id: "doc-3", name: "Dr. Meena Rao", speciality: "Pediatrics" },
];

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
];

const appointmentSchema = z.object({
  patientId: z.string().min(1, "Select a patient"),
  doctorId: z.string().min(1, "Select a doctor"),
  date: z.date({ required_error: "Select a date" }),
  timeSlot: z.string().min(1, "Select a time slot"),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

function generateTokenNo(): number {
  return mockQueue.length + Math.floor(1 + Math.random() * 5);
}

export default function AppointmentBooking() {
  const [activeTab, setActiveTab] = useState("book");
  const [patientSearch, setPatientSearch] = useState("");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientId: "",
      doctorId: "",
      date: undefined,
      timeSlot: "",
    },
  });

  const filteredPatients = useMemo(() => {
    if (!patientSearch) return [];
    const q = patientSearch.toLowerCase();
    return mockPatients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.phone.includes(q) ||
        p.patientId.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [patientSearch]);

  const selectPatient = (patientId: string) => {
    form.setValue("patientId", patientId, { shouldValidate: true });
    setPatientSearch("");
  };

  const selectSlot = (slot: string) => {
    setSelectedSlot(slot);
    form.setValue("timeSlot", slot, { shouldValidate: true });
  };

  const onSubmit = (data: AppointmentFormValues) => {
    const patient = mockPatients.find((p) => p.patientId === data.patientId);
    const doctor = DOCTORS.find((d) => d.id === data.doctorId);
    console.log("Appointment booked:", data);
    toast({
      title: "Appointment Booked",
      description: `${patient?.name} with ${doctor?.name} on ${format(data.date, "PPP")} at ${data.timeSlot}`,
    });
    form.reset();
    setSelectedSlot(null);
  };

  const handleWalkIn = () => {
    const token = generateTokenNo();
    toast({
      title: "Walk-in Token Generated",
      description: `Token #${token} — Patient will be added to today's queue`,
    });
  };

  const selectedPatientId = form.watch("patientId");
  const selectedPatient = mockPatients.find((p) => p.patientId === selectedPatientId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <CalendarDays className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Appointments</h1>
            <p className="text-sm text-muted-foreground">Book appointments or generate walk-in tokens</p>
          </div>
        </div>
        <Button variant="outline" className="gap-2" onClick={handleWalkIn}>
          <Zap className="h-4 w-4" />
          Walk-in Token
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="book" className="gap-2">
            <CalendarDays className="h-4 w-4" />
            Book Appointment
          </TabsTrigger>
          <TabsTrigger value="today" className="gap-2">
            <Clock className="h-4 w-4" />
            Today's Schedule
          </TabsTrigger>
        </TabsList>

        {/* Book Appointment Tab */}
        <TabsContent value="book" className="mt-4">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">New Appointment</CardTitle>
              <CardDescription>Select patient, doctor, date, and time</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  {/* Patient Search */}
                  <FormField
                    control={form.control}
                    name="patientId"
                    render={() => (
                      <FormItem>
                        <FormLabel>Patient *</FormLabel>
                        {selectedPatient ? (
                          <div className="flex items-center gap-2 p-2 rounded-md border bg-muted/50">
                            <Badge variant="secondary" className="font-mono">{selectedPatient.patientId}</Badge>
                            <span className="font-medium text-sm">{selectedPatient.name}</span>
                            <span className="text-muted-foreground text-sm">• {selectedPatient.phone}</span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="ml-auto h-7 text-xs"
                              onClick={() => form.setValue("patientId", "")}
                            >
                              Change
                            </Button>
                          </div>
                        ) : (
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                              placeholder="Search patient by name, phone, or ID..."
                              value={patientSearch}
                              onChange={(e) => setPatientSearch(e.target.value)}
                              className="pl-9"
                            />
                            {filteredPatients.length > 0 && (
                              <div className="absolute z-10 w-full mt-1 border rounded-md bg-popover shadow-md">
                                {filteredPatients.map((p) => (
                                  <button
                                    key={p.id}
                                    type="button"
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent text-left"
                                    onClick={() => selectPatient(p.patientId)}
                                  >
                                    <Badge variant="secondary" className="font-mono text-xs">{p.patientId}</Badge>
                                    <span className="font-medium">{p.name}</span>
                                    <span className="text-muted-foreground ml-auto">{p.phone}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Doctor + Date row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="doctorId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Doctor *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select doctor" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {DOCTORS.map((doc) => (
                                <SelectItem key={doc.id} value={doc.id}>
                                  {doc.name} ({doc.speciality})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date *</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full pl-3 text-left font-normal",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                initialFocus
                                className={cn("p-3 pointer-events-auto")}
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Time Slots */}
                  <FormField
                    control={form.control}
                    name="timeSlot"
                    render={() => (
                      <FormItem>
                        <FormLabel>Time Slot *</FormLabel>
                        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                          {TIME_SLOTS.map((slot) => (
                            <Button
                              key={slot}
                              type="button"
                              variant={selectedSlot === slot ? "default" : "outline"}
                              size="sm"
                              className="text-xs"
                              onClick={() => selectSlot(slot)}
                            >
                              {selectedSlot === slot && <Check className="h-3 w-3 mr-1" />}
                              {slot}
                            </Button>
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-12 text-base gap-2">
                    <CalendarDays className="h-5 w-5" />
                    Book Appointment
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Today's Schedule Tab */}
        <TabsContent value="today" className="mt-4">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Today's Schedule</CardTitle>
              <CardDescription>{format(new Date(), "EEEE, MMMM d, yyyy")}</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[70px]">Token</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Doctor</TableHead>
                    <TableHead className="w-[80px]">Time</TableHead>
                    <TableHead className="w-[120px]">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockQueue.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                          {item.tokenNo}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-sm">{item.patient.name}</p>
                          <p className="text-xs text-muted-foreground">{item.patient.patientId}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{item.doctor}</TableCell>
                      <TableCell className="font-mono text-sm">{item.appointmentTime}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            item.status === "completed"
                              ? "default"
                              : item.status === "in-consultation"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {item.status === "in-consultation"
                            ? "In Consultation"
                            : item.status === "completed"
                            ? "Completed"
                            : "Waiting"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

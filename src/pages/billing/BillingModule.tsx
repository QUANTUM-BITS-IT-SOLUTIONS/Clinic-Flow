import { useState, useMemo, useRef } from "react";
import { mockPatients, Patient } from "@/lib/mock-data";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Search, Plus, Trash2, Printer, Receipt, IndianRupee, Percent } from "lucide-react";
import { cn } from "@/lib/utils";

const SERVICE_CATALOG = [
  { id: "s1", name: "Consultation", price: 500 },
  { id: "s2", name: "Follow-up Visit", price: 300 },
  { id: "s3", name: "Blood Test (CBC)", price: 450 },
  { id: "s4", name: "Urine Test", price: 200 },
  { id: "s5", name: "X-Ray", price: 800 },
  { id: "s6", name: "ECG", price: 600 },
  { id: "s7", name: "Ultrasound", price: 1500 },
  { id: "s8", name: "Dressing / Wound Care", price: 250 },
  { id: "s9", name: "Injection", price: 150 },
  { id: "s10", name: "Nebulization", price: 200 },
];

const GST_RATES = [
  { label: "No GST", value: 0 },
  { label: "5%", value: 5 },
  { label: "12%", value: 12 },
  { label: "18%", value: 18 },
];

interface LineItem {
  id: string;
  serviceId: string;
  name: string;
  qty: number;
  unitPrice: number;
  total: number;
}

function generateBillId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `INV-${num}`;
}

export default function BillingModule() {
  const [patientSearch, setPatientSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [items, setItems] = useState<LineItem[]>([]);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [gstRate, setGstRate] = useState(0);
  const [billGenerated, setBillGenerated] = useState(false);
  const [billId] = useState(generateBillId);
  const receiptRef = useRef<HTMLDivElement>(null);

  const filteredPatients = useMemo(() => {
    if (!patientSearch || selectedPatient) return [];
    const q = patientSearch.toLowerCase();
    return mockPatients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.phone.includes(q) ||
        p.patientId.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [patientSearch, selectedPatient]);

  const addItem = (serviceId: string) => {
    const service = SERVICE_CATALOG.find((s) => s.id === serviceId);
    if (!service) return;
    const existing = items.find((i) => i.serviceId === serviceId);
    if (existing) {
      setItems(items.map((i) =>
        i.serviceId === serviceId
          ? { ...i, qty: i.qty + 1, total: (i.qty + 1) * i.unitPrice }
          : i
      ));
    } else {
      setItems([...items, {
        id: crypto.randomUUID(),
        serviceId,
        name: service.name,
        qty: 1,
        unitPrice: service.price,
        total: service.price,
      }]);
    }
  };

  const updateQty = (id: string, qty: number) => {
    if (qty < 1) return;
    setItems(items.map((i) =>
      i.id === id ? { ...i, qty, total: qty * i.unitPrice } : i
    ));
  };

  const removeItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const subtotal = items.reduce((sum, i) => sum + i.total, 0);
  const discountAmount = Math.round(subtotal * discountPercent / 100);
  const afterDiscount = subtotal - discountAmount;
  const gstAmount = Math.round(afterDiscount * gstRate / 100);
  const grandTotal = afterDiscount + gstAmount;

  const handleGenerateBill = () => {
    if (!selectedPatient) {
      toast({ title: "Select a patient", variant: "destructive" });
      return;
    }
    if (items.length === 0) {
      toast({ title: "Add at least one item", variant: "destructive" });
      return;
    }
    setBillGenerated(true);
    toast({ title: "Bill Generated", description: `${billId} — ₹${grandTotal.toLocaleString("en-IN")}` });
  };

  const handlePrint = () => {
    if (receiptRef.current) {
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(`
          <html><head><title>${billId}</title>
          <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 24px; max-width: 600px; margin: auto; color: #1a1a1a; }
            table { width: 100%; border-collapse: collapse; margin: 12px 0; }
            th, td { padding: 8px 12px; text-align: left; border-bottom: 1px solid #e5e5e5; font-size: 13px; }
            th { font-weight: 600; background: #f8f8f8; }
            .text-right { text-align: right; }
            .total-row td { font-weight: 700; border-top: 2px solid #333; }
            h2 { margin: 0 0 4px; } p { margin: 4px 0; color: #666; font-size: 13px; }
            .header { text-align: center; margin-bottom: 16px; }
            .footer { text-align: center; margin-top: 24px; font-size: 12px; color: #999; }
          </style></head><body>
          ${receiptRef.current.innerHTML}
          <script>window.print();window.close();</script>
          </body></html>
        `);
        printWindow.document.close();
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Receipt className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Billing</h1>
            <p className="text-sm text-muted-foreground">Create invoices and generate receipts</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Bill Builder */}
        <div className="lg:col-span-2 space-y-4">
          {/* Patient Selection */}
          <Card>
            <CardContent className="p-4">
              <label className="text-sm font-medium mb-2 block">Patient *</label>
              {selectedPatient ? (
                <div className="flex items-center gap-2 p-2 rounded-md border bg-muted/50">
                  <Badge variant="secondary" className="font-mono">{selectedPatient.patientId}</Badge>
                  <span className="font-medium text-sm">{selectedPatient.name}</span>
                  <span className="text-muted-foreground text-sm">• {selectedPatient.phone}</span>
                  <Button
                    type="button" variant="ghost" size="sm"
                    className="ml-auto h-7 text-xs"
                    onClick={() => { setSelectedPatient(null); setPatientSearch(""); setBillGenerated(false); }}
                  >Change</Button>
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
                          key={p.id} type="button"
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent text-left"
                          onClick={() => { setSelectedPatient(p); setPatientSearch(""); }}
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
            </CardContent>
          </Card>

          {/* Add Services */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Line Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <Select onValueChange={addItem}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Add service / test..." />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_CATALOG.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.name} — ₹{s.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {items.length > 0 && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Service</TableHead>
                      <TableHead className="w-[80px]">Qty</TableHead>
                      <TableHead className="w-[100px] text-right">Rate</TableHead>
                      <TableHead className="w-[100px] text-right">Amount</TableHead>
                      <TableHead className="w-[40px]" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium text-sm">{item.name}</TableCell>
                        <TableCell>
                          <Input
                            type="number" min={1} value={item.qty}
                            onChange={(e) => updateQty(item.id, parseInt(e.target.value) || 1)}
                            className="h-8 w-16 text-center"
                          />
                        </TableCell>
                        <TableCell className="text-right font-mono text-sm">₹{item.unitPrice}</TableCell>
                        <TableCell className="text-right font-mono text-sm font-semibold">₹{item.total.toLocaleString("en-IN")}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removeItem(item.id)}>
                            <Trash2 className="h-3.5 w-3.5 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}

              {items.length === 0 && (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No items added yet. Select a service above.
                </div>
              )}
            </CardContent>
          </Card>

          {/* Discount & GST */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 flex items-center gap-1.5 block">
                    <Percent className="h-3.5 w-3.5" /> Discount (%)
                  </label>
                  <Input
                    type="number" min={0} max={100} value={discountPercent}
                    onChange={(e) => setDiscountPercent(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="h-9"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 flex items-center gap-1.5 block">
                    <IndianRupee className="h-3.5 w-3.5" /> GST Rate
                  </label>
                  <Select value={String(gstRate)} onValueChange={(v) => setGstRate(Number(v))}>
                    <SelectTrigger className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {GST_RATES.map((r) => (
                        <SelectItem key={r.value} value={String(r.value)}>{r.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Summary & Receipt */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Bill Summary</CardTitle>
              <CardDescription>{billId}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Discount ({discountPercent}%)</span>
                  <span className="font-mono text-destructive">-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              {gstRate > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST ({gstRate}%)</span>
                  <span className="font-mono">+₹{gstAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span className="font-mono">₹{grandTotal.toLocaleString("en-IN")}</span>
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              {!billGenerated ? (
                <Button className="w-full gap-2" onClick={handleGenerateBill}>
                  <Receipt className="h-4 w-4" />
                  Generate Bill
                </Button>
              ) : (
                <Button className="w-full gap-2" variant="outline" onClick={handlePrint}>
                  <Printer className="h-4 w-4" />
                  Print Receipt
                </Button>
              )}
            </CardFooter>
          </Card>

          {/* Hidden printable receipt */}
          {billGenerated && selectedPatient && (
            <div className="hidden">
              <div ref={receiptRef}>
                <div className="header">
                  <h2>Sharma Health Clinic</h2>
                  <p>123 Medical Lane, Mumbai</p>
                  <p>Phone: 022-12345678 | GSTIN: 27XXXXX1234Z1</p>
                </div>
                <hr />
                <p><strong>Invoice:</strong> {billId}</p>
                <p><strong>Date:</strong> {new Date().toLocaleDateString("en-IN")}</p>
                <p><strong>Patient:</strong> {selectedPatient.name} ({selectedPatient.patientId})</p>
                <p><strong>Phone:</strong> {selectedPatient.phone}</p>
                <table>
                  <thead>
                    <tr><th>Service</th><th>Qty</th><th className="text-right">Rate</th><th className="text-right">Amount</th></tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.qty}</td>
                        <td className="text-right">₹{item.unitPrice}</td>
                        <td className="text-right">₹{item.total.toLocaleString("en-IN")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <table>
                  <tbody>
                    <tr><td>Subtotal</td><td className="text-right">₹{subtotal.toLocaleString("en-IN")}</td></tr>
                    {discountPercent > 0 && <tr><td>Discount ({discountPercent}%)</td><td className="text-right">-₹{discountAmount.toLocaleString("en-IN")}</td></tr>}
                    {gstRate > 0 && <tr><td>GST ({gstRate}%)</td><td className="text-right">+₹{gstAmount.toLocaleString("en-IN")}</td></tr>}
                    <tr className="total-row"><td><strong>Grand Total</strong></td><td className="text-right"><strong>₹{grandTotal.toLocaleString("en-IN")}</strong></td></tr>
                  </tbody>
                </table>
                <div className="footer">
                  <p>Thank you for visiting Sharma Health Clinic</p>
                  <p>This is a computer-generated receipt</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

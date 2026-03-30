import { useState, useMemo } from "react";
import { mockInventory, InventoryItem } from "@/lib/mock-data";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  Package, Search, AlertTriangle, Filter, X, Plus,
  Pill, ShieldCheck, Wrench,
} from "lucide-react";

const CATEGORIES = ["All", "Medicine", "Consumable", "Equipment"];

export default function InventoryManagement() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showLowOnly, setShowLowOnly] = useState(false);

  const filtered = useMemo(() => {
    return mockInventory.filter((item) => {
      const q = search.toLowerCase();
      const matchSearch = !q || item.name.toLowerCase().includes(q) || item.supplier.toLowerCase().includes(q);
      const matchCategory = categoryFilter === "All" || item.category === categoryFilter;
      const matchLow = !showLowOnly || item.quantity <= item.reorderLevel;
      return matchSearch && matchCategory && matchLow;
    });
  }, [search, categoryFilter, showLowOnly]);

  const lowStockCount = mockInventory.filter((i) => i.quantity <= i.reorderLevel).length;
  const totalValue = mockInventory.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const hasFilters = search || categoryFilter !== "All" || showLowOnly;

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("All");
    setShowLowOnly(false);
  };

  const categoryIcon = (cat: string) => {
    switch (cat) {
      case "Medicine": return <Pill className="h-3.5 w-3.5" />;
      case "Consumable": return <ShieldCheck className="h-3.5 w-3.5" />;
      case "Equipment": return <Wrench className="h-3.5 w-3.5" />;
      default: return null;
    }
  };

  const stockLevel = (item: InventoryItem) => {
    const pct = Math.min(100, (item.quantity / (item.reorderLevel * 3)) * 100);
    const isLow = item.quantity <= item.reorderLevel;
    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className={isLow ? "text-destructive font-medium" : "text-muted-foreground"}>
            {item.quantity} units
          </span>
          {isLow && <AlertTriangle className="h-3 w-3 text-destructive" />}
        </div>
        <Progress value={pct} className={`h-1.5 ${isLow ? "[&>div]:bg-destructive" : ""}`} />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Package className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Inventory</h1>
            <p className="text-sm text-muted-foreground">{mockInventory.length} items · Total value ₹{totalValue.toLocaleString("en-IN")}</p>
          </div>
        </div>
        <Button className="gap-2" onClick={() => toast({ title: "Add Item form coming soon" })}>
          <Plus className="h-4 w-4" /> Add Item
        </Button>
      </div>

      {/* Alert Cards */}
      {lowStockCount > 0 && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <div>
              <p className="font-semibold text-sm">{lowStockCount} items below reorder level</p>
              <p className="text-xs text-muted-foreground">Review and restock these items to avoid shortages</p>
            </div>
            <Button variant="outline" size="sm" className="ml-auto" onClick={() => setShowLowOnly(true)}>
              View Low Stock
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by name or supplier..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <div className="flex gap-2">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[150px]">
                  <Filter className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c === "All" ? "All Categories" : c}</SelectItem>)}
                </SelectContent>
              </Select>
              <Button variant={showLowOnly ? "default" : "outline"} size="sm" className="gap-1.5 h-10" onClick={() => setShowLowOnly(!showLowOnly)}>
                <AlertTriangle className="h-3.5 w-3.5" /> Low Stock
              </Button>
              {hasFilters && (
                <Button variant="ghost" size="icon" onClick={clearFilters}><X className="h-4 w-4" /></Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="w-[110px]">Category</TableHead>
                <TableHead className="w-[140px]">Stock Level</TableHead>
                <TableHead className="w-[90px] text-right">Unit ₹</TableHead>
                <TableHead className="w-[110px]">Expiry</TableHead>
                <TableHead className="w-[130px]">Supplier</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                    No items match your criteria
                  </TableCell>
                </TableRow>
              ) : filtered.map((item) => {
                const isLow = item.quantity <= item.reorderLevel;
                const isExpiringSoon = item.expiryDate !== "N/A" && new Date(item.expiryDate) < new Date("2026-10-01");
                return (
                  <TableRow key={item.id} className={isLow ? "bg-destructive/5" : ""}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{item.name}</span>
                        {isLow && <Badge variant="destructive" className="text-xs">Low</Badge>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="gap-1 text-xs">
                        {categoryIcon(item.category)} {item.category}
                      </Badge>
                    </TableCell>
                    <TableCell>{stockLevel(item)}</TableCell>
                    <TableCell className="text-right font-mono text-sm">₹{item.unitPrice}</TableCell>
                    <TableCell>
                      <span className={`text-sm ${isExpiringSoon ? "text-warning font-medium" : "text-muted-foreground"}`}>
                        {item.expiryDate}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{item.supplier}</TableCell>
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

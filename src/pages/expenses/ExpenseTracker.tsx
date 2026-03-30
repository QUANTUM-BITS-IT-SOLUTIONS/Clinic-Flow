import { useState, useMemo } from "react";
import { mockExpenses, mockExpenseSummary, Expense } from "@/lib/mock-data";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Wallet, Plus, Search, Filter, X, TrendingDown,
  IndianRupee, PieChart as PieIcon, List, ArrowUpRight,
} from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const CATEGORIES = ["All", "Rent", "Salaries", "Supplies", "Equipment", "Utilities", "Marketing", "Miscellaneous"];

const monthlyExpensesByCategory = [
  { month: "Sep", Rent: 45000, Salaries: 115000, Supplies: 15000, Utilities: 8000, Other: 12000 },
  { month: "Oct", Rent: 45000, Salaries: 118000, Supplies: 20000, Utilities: 9000, Other: 8000 },
  { month: "Nov", Rent: 45000, Salaries: 118000, Supplies: 17000, Utilities: 7500, Other: 10000 },
  { month: "Dec", Rent: 45000, Salaries: 120000, Supplies: 22000, Utilities: 8500, Other: 15000 },
  { month: "Jan", Rent: 45000, Salaries: 120000, Supplies: 19000, Utilities: 9200, Other: 9000 },
  { month: "Feb", Rent: 45000, Salaries: 120000, Supplies: 23900, Utilities: 9700, Other: 10100 },
];

export default function ExpenseTracker() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filtered = useMemo(() => {
    return mockExpenses.filter((e) => {
      const q = search.toLowerCase();
      const matchSearch = !q || e.description.toLowerCase().includes(q);
      const matchCat = categoryFilter === "All" || e.category === categoryFilter;
      return matchSearch && matchCat;
    });
  }, [search, categoryFilter]);

  const totalExpenses = mockExpenses.reduce((s, e) => s + e.amount, 0);
  const monthlyRevenue = 320000; // Feb mock
  const profitMargin = Math.round(((monthlyRevenue - totalExpenses) / monthlyRevenue) * 100);
  const hasFilters = search || categoryFilter !== "All";

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("All");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Wallet className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Expenses</h1>
            <p className="text-sm text-muted-foreground">Track spending & profit margins</p>
          </div>
        </div>
        <Button className="gap-2" onClick={() => toast({ title: "Add Expense form coming soon" })}>
          <Plus className="h-4 w-4" /> Add Expense
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 mb-2">
              <TrendingDown className="h-4 w-4 text-destructive" />
            </div>
            <p className="text-2xl font-bold">₹{totalExpenses.toLocaleString("en-IN")}</p>
            <p className="text-xs text-muted-foreground">Total expenses (Feb)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 mb-2">
              <IndianRupee className="h-4 w-4 text-primary" />
            </div>
            <p className="text-2xl font-bold">₹{monthlyRevenue.toLocaleString("en-IN")}</p>
            <p className="text-xs text-muted-foreground">Revenue (Feb)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 mb-2">
              <ArrowUpRight className="h-4 w-4 text-primary" />
            </div>
            <p className="text-2xl font-bold">₹{(monthlyRevenue - totalExpenses).toLocaleString("en-IN")}</p>
            <p className="text-xs text-muted-foreground">Net profit (Feb)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 mb-2">
              <PieIcon className="h-4 w-4 text-primary" />
            </div>
            <p className="text-2xl font-bold">{profitMargin}%</p>
            <p className="text-xs text-muted-foreground">Profit margin</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="entries">
        <TabsList>
          <TabsTrigger value="entries" className="gap-1.5"><List className="h-3.5 w-3.5" /> Entries</TabsTrigger>
          <TabsTrigger value="breakdown" className="gap-1.5"><PieIcon className="h-3.5 w-3.5" /> Breakdown</TabsTrigger>
        </TabsList>

        <TabsContent value="entries" className="space-y-4 mt-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search expenses..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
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
                  {hasFilters && (
                    <Button variant="ghost" size="icon" onClick={clearFilters}><X className="h-4 w-4" /></Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Expense Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Date</TableHead>
                    <TableHead className="w-[120px]">Category</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-[100px] text-right">Amount</TableHead>
                    <TableHead className="w-[100px]">Paid By</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                        No expenses found
                      </TableCell>
                    </TableRow>
                  ) : filtered.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="text-sm text-muted-foreground">{e.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{e.category}</Badge>
                      </TableCell>
                      <TableCell className="font-medium text-sm">{e.description}</TableCell>
                      <TableCell className="text-right font-mono text-sm font-semibold">₹{e.amount.toLocaleString("en-IN")}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{e.paidBy}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            {filtered.length > 0 && (
              <CardFooter className="justify-end border-t py-3 px-4">
                <p className="text-sm font-semibold">
                  Total: <span className="font-mono">₹{filtered.reduce((s, e) => s + e.amount, 0).toLocaleString("en-IN")}</span>
                </p>
              </CardFooter>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="breakdown" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Expense Distribution (February)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={mockExpenseSummary} dataKey="amount" nameKey="category" cx="50%" cy="50%" outerRadius={90} innerRadius={45} paddingAngle={3}>
                      {mockExpenseSummary.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: number) => `₹${v.toLocaleString("en-IN")}`} />
                    <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Monthly Trend */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Monthly Expense Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={monthlyExpensesByCategory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
                    <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v: number) => `₹${v.toLocaleString("en-IN")}`} />
                    <Bar dataKey="Rent" stackId="a" fill="hsl(217, 91%, 60%)" />
                    <Bar dataKey="Salaries" stackId="a" fill="hsl(142, 71%, 45%)" />
                    <Bar dataKey="Supplies" stackId="a" fill="hsl(38, 92%, 50%)" />
                    <Bar dataKey="Utilities" stackId="a" fill="hsl(270, 60%, 55%)" />
                    <Bar dataKey="Other" stackId="a" fill="hsl(210, 16%, 47%)" radius={[4, 4, 0, 0]} />
                    <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

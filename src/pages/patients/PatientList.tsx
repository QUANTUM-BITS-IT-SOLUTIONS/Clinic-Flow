import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { mockPatients, Patient } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, UserPlus, Users, Filter, X } from "lucide-react";

const BLOOD_GROUPS = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const GENDERS = ["All", "Male", "Female", "Other"];

export default function PatientList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");
  const [bloodGroupFilter, setBloodGroupFilter] = useState("All");

  const filtered = useMemo(() => {
    return mockPatients.filter((p) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.phone.includes(q) ||
        p.patientId.toLowerCase().includes(q);
      const matchesGender = genderFilter === "All" || p.gender === genderFilter;
      const matchesBlood = bloodGroupFilter === "All" || p.bloodGroup === bloodGroupFilter;
      return matchesSearch && matchesGender && matchesBlood;
    });
  }, [search, genderFilter, bloodGroupFilter]);

  const hasFilters = search || genderFilter !== "All" || bloodGroupFilter !== "All";

  const clearFilters = () => {
    setSearch("");
    setGenderFilter("All");
    setBloodGroupFilter("All");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Patients</h1>
            <p className="text-sm text-muted-foreground">{mockPatients.length} registered patients</p>
          </div>
        </div>
        <Button onClick={() => navigate("/patients/register")} className="gap-2">
          <UserPlus className="h-4 w-4" />
          Register Patient
        </Button>
      </div>

      {/* Search & Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, phone, or patient ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Select value={genderFilter} onValueChange={setGenderFilter}>
                <SelectTrigger className="w-[130px]">
                  <Filter className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {GENDERS.map((g) => (
                    <SelectItem key={g} value={g}>{g === "All" ? "All Genders" : g}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BLOOD_GROUPS.map((bg) => (
                    <SelectItem key={bg} value={bg}>{bg === "All" ? "All Blood" : bg}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {hasFilters && (
                <Button variant="ghost" size="icon" onClick={clearFilters} className="shrink-0">
                  <X className="h-4 w-4" />
                </Button>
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
                <TableHead className="w-[120px]">Patient ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="w-[60px]">Age</TableHead>
                <TableHead className="w-[80px]">Gender</TableHead>
                <TableHead className="w-[120px]">Phone</TableHead>
                <TableHead className="w-[90px]">Blood</TableHead>
                <TableHead className="w-[110px]">Last Visit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                    No patients found matching your criteria
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((p) => (
                  <TableRow key={p.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {p.patientId}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>{p.age}</TableCell>
                    <TableCell>{p.gender}</TableCell>
                    <TableCell className="font-mono text-sm">{p.phone}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{p.bloodGroup}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{p.lastVisit}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { UserRole } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity, Shield, Stethoscope, UserCheck } from "lucide-react";

const roleOptions: { role: UserRole; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { role: "admin", label: "Admin", desc: "Full access to all features", icon: Shield },
  { role: "doctor", label: "Doctor", desc: "Queue & prescriptions", icon: Stethoscope },
  { role: "receptionist", label: "Receptionist", desc: "Registration & billing", icon: UserCheck },
];

export default function Login() {
  const [selectedRole, setSelectedRole] = useState<UserRole>("admin");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <Activity className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">ClinicOS</h1>
          <p className="text-sm text-muted-foreground">
            AI-Powered Clinic Performance Operating System
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sign In</CardTitle>
            <CardDescription>
              Demo mode — select a role to explore the dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="admin@clinicflow.in" defaultValue="admin@clinicflow.in" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" defaultValue="demo1234" />
              </div>

              <div className="space-y-2">
                <Label>Login as</Label>
                <div className="grid grid-cols-3 gap-2">
                  {roleOptions.map(({ role, label, desc, icon: Icon }) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center transition-all ${
                        selectedRole === role
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-xs font-medium">{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full h-11 text-sm font-medium">
                Sign In as {roleOptions.find(r => r.role === selectedRole)?.label}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          Revenue Optimization • AI Churn Prevention • Multi-Branch
        </p>
      </div>
    </div>
  );
}

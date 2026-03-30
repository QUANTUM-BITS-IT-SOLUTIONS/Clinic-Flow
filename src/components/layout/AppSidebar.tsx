import {
  Users,
  CalendarDays,
  Receipt,
  BarChart3,
  Package,
  Wallet,
  Settings,
  UserCog,
  Stethoscope,
  Search,
  UserPlus,
  LogOut,
  Activity,
  Workflow,
  Brain,
  MessageSquare,
  Building2,
  Flame,
  TrendingUp,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { UserRole } from "@/lib/mock-data";

interface NavItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: UserRole[];
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    label: "Operations",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: Activity, roles: ["admin", "doctor", "receptionist"] },
      { title: "Patients", url: "/patients", icon: Users, roles: ["admin", "receptionist"] },
      { title: "Register Patient", url: "/patients/register", icon: UserPlus, roles: ["receptionist"] },
      { title: "Appointments", url: "/appointments", icon: CalendarDays, roles: ["admin", "receptionist"] },
      { title: "My Queue", url: "/queue", icon: Stethoscope, roles: ["doctor"] },
      { title: "Patient Search", url: "/patients/search", icon: Search, roles: ["doctor"] },
      { title: "Treatment Plans", url: "/treatments", icon: Stethoscope, roles: ["admin", "doctor"] },
      { title: "Billing", url: "/billing", icon: Receipt, roles: ["admin", "receptionist"] },
      { title: "Inventory", url: "/inventory", icon: Package, roles: ["admin"] },
      { title: "Expenses", url: "/expenses", icon: Wallet, roles: ["admin"] },
    ],
  },
  {
    label: "Performance Intelligence",
    items: [
      { title: "Analytics", url: "/analytics", icon: BarChart3, roles: ["admin"] },
      { title: "Patient Lifecycle", url: "/patients/lifecycle", icon: Workflow, roles: ["admin"] },
      { title: "Churn Prediction", url: "/analytics/churn", icon: Brain, roles: ["admin"] },
      { title: "Conversion Funnel", url: "/analytics/conversions", icon: TrendingUp, roles: ["admin"] },
      { title: "Heatmaps", url: "/analytics/heatmaps", icon: Flame, roles: ["admin"] },
      { title: "WhatsApp Automation", url: "/automation", icon: MessageSquare, roles: ["admin"] },
      { title: "Multi-Branch", url: "/branches", icon: Building2, roles: ["admin"] },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Settings", url: "/settings", icon: Settings, roles: ["admin"] },
      { title: "Users", url: "/users", icon: UserCog, roles: ["admin"] },
    ],
  },
];

export function AppSidebar() {
  const { user, logout } = useAuth();
  const role = user?.role || "admin";

  return (
    <Sidebar>
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
          <Activity className="h-5 w-5 text-sidebar-primary-foreground" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-sidebar-foreground">ClinicOS</span>
          <span className="text-[10px] text-sidebar-foreground/50">Performance OS</span>
        </div>
      </div>

      <SidebarContent>
        {navGroups.map((group) => {
          const visibleItems = group.items.filter((item) => item.roles.includes(role));
          if (visibleItems.length === 0) return null;
          return (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel className="text-sidebar-foreground/50 text-xs uppercase tracking-wider">
                {group.label}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {visibleItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink
                          to={item.url}
                          className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                        >
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-accent text-xs font-medium text-sidebar-accent-foreground">
            {user?.name?.charAt(0)}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-sidebar-foreground">{user?.name}</span>
            <span className="text-xs text-sidebar-foreground/50 capitalize">{user?.role}</span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}

import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity, BarChart3, Baby, Syringe, Stethoscope, Brain, HeartPulse, Bug,
  Upload, Map, Users, FileText, Bell, Calculator, Sparkles,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useRole, ROLE_NAV } from "@/lib/role-context";

const overview = [
  { title: "Command Center", url: "/dashboard", icon: BarChart3 },
  { title: "AI Insights", url: "/ai", icon: Sparkles },
];
const programs = [
  { title: "Maternal Health", url: "/maternal", icon: Baby },
  { title: "Child Health", url: "/child", icon: HeartPulse },
  { title: "Immunization", url: "/immunization", icon: Syringe },
  { title: "TB Control", url: "/tb", icon: Stethoscope },
  { title: "NCD", url: "/ncd", icon: Activity },
  { title: "Vector-borne", url: "/vector", icon: Bug },
];
const ops = [
  { title: "Data Import", url: "/import", icon: Upload },
  { title: "Geo Analytics", url: "/maps", icon: Map },
  { title: "Workforce", url: "/workforce", icon: Users },
  { title: "Reports", url: "/reports", icon: FileText },
  { title: "Alerts", url: "/alerts", icon: Bell },
  { title: "PH Calculator", url: "/calculator", icon: Calculator },
];

export function AppSidebar() {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const isActive = (u: string) => path === u || path.startsWith(u + "/");
  const { role } = useRole();
  const allowed = ROLE_NAV[role];

  const renderGroup = (label: string, items: typeof overview) => {
    const visible = items.filter((i) => allowed.has(i.url));
    if (visible.length === 0) return null;
    return (
      <SidebarGroup>
        <SidebarGroupLabel>{label}</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {visible.map((item) => (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                  <Link to={item.url} className="flex items-center gap-2">
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 py-4">
        <Link to="/dashboard" className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-[var(--shadow-glow)]">
            <Activity className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight">DH Command</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Public Health Intel
            </span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {renderGroup("Overview", overview)}
        {renderGroup("Programs", programs)}
        {renderGroup("Operations", ops)}
        <div className="mt-2 px-4">
          <div className="rounded-xl border bg-gradient-to-br from-primary/10 via-accent/5 to-transparent p-3">
            <div className="flex items-center gap-2 text-xs font-medium">
              <Brain className="h-3.5 w-3.5 text-primary" />
              AI ready
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Ask the assistant to summarise uploads, rank PHCs, or draft a review note.
            </p>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

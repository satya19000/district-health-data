import { createFileRoute } from "@tanstack/react-router";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { KpiCard } from "@/components/kpi-card";
import { PageHeader } from "@/components/page-header";
import { tbCascade } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/tb")({
  component: TB,
});

function TB() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Programs" title="TB Control (NTEP)" subtitle="Presumptive screening, diagnosis and treatment outcomes." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Notifications (YTD)" value={1142} trend={+86} tone="warning" />
        <KpiCard label="Treatment Success" value={89.6} unit="%" target={90} trend={+0.9} tone="success" />
        <KpiCard label="Lost to follow-up" value={3.1} unit="%" trend={-0.4} tone="success" />
        <KpiCard label="MDR-TB cases" value={42} trend={+3} tone="danger" />
      </div>

      <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
        <h3 className="text-sm font-semibold">Care cascade</h3>
        <p className="text-xs text-muted-foreground">Presumptive → Tested → Diagnosed → On treatment → Successful</p>
        <div className="mt-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={tbCascade} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis type="number" fontSize={12} stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="stage" type="category" fontSize={12} stroke="hsl(var(--muted-foreground))" width={110} />
              <Tooltip contentStyle={{ borderRadius: 12 }} />
              <Bar dataKey="value" fill="#6366f1" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from "recharts";
import { KpiCard } from "@/components/kpi-card";
import { PageHeader } from "@/components/page-header";
import { immunizationByAntigen } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/immunization")({
  component: Immunization,
});

function Immunization() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Programs" title="Immunization" subtitle="UIP antigen-wise coverage and dropout analysis." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Full Immunization" value={86.2} unit="%" target={95} trend={+1.4} tone="warning" />
        <KpiCard label="Penta 1→3 Dropout" value={4.2} unit="%" trend={-0.5} tone="success" />
        <KpiCard label="Measles 1→2 Dropout" value={8.4} unit="%" trend={+0.3} tone="warning" />
        <KpiCard label="VPD Cases (30d)" value={9} trend={-2} tone="success" />
      </div>

      <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
        <h3 className="text-sm font-semibold">Coverage by antigen</h3>
        <p className="text-xs text-muted-foreground">National target: 95%</p>
        <div className="mt-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={immunizationByAntigen} margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="antigen" fontSize={12} stroke="hsl(var(--muted-foreground))" />
              <YAxis fontSize={12} stroke="hsl(var(--muted-foreground))" domain={[60, 100]} />
              <Tooltip contentStyle={{ borderRadius: 12 }} />
              <Bar dataKey="coverage" radius={[6, 6, 0, 0]}>
                {immunizationByAntigen.map((d, i) => (
                  <Cell key={i} fill={d.coverage >= 95 ? "#10b981" : d.coverage >= 85 ? "#f59e0b" : "#ef4444"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

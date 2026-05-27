import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { vector } from "@/lib/sample-data";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";

export const Route = createFileRoute("/_authenticated/vector")({
  component: VectorPage,
});

function VectorPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Programs · NVBDCP"
        title="Vector-borne Diseases"
        subtitle="Dengue, Malaria and Chikungunya surveillance with hotspot mapping."
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {vector.kpis.map((k) => <KpiCard {...k} key={k.key} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-3">
          <div className="mb-3 text-sm font-medium">Weekly outbreak curve</div>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={vector.outbreakTrend}>
                <defs>
                  <linearGradient id="den" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="week" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="dengue" stroke="hsl(var(--destructive))" fill="url(#den)" />
                <Area type="monotone" dataKey="malaria" stroke="hsl(var(--warning))" fill="hsl(var(--warning))" fillOpacity={0.15} />
                <Area type="monotone" dataKey="chikun" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-2">
          <div className="mb-3 text-sm font-medium">Mandal hotspots</div>
          <div className="space-y-2">
            {vector.hotspots.map((h) => (
              <div key={h.mandal} className="flex items-center justify-between rounded-xl border p-3">
                <div>
                  <div className="text-sm font-medium">{h.mandal}</div>
                  <div className="text-xs text-muted-foreground">{h.cases} cases reported</div>
                </div>
                <Badge variant={h.level === "danger" ? "destructive" : "secondary"}>
                  {h.level === "danger" ? "Outbreak" : "Watch"}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { childHealth } from "@/lib/sample-data";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar,
} from "recharts";

export const Route = createFileRoute("/_authenticated/child")({
  component: ChildHealthPage,
});

function ChildHealthPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Programs · RCH"
        title="Child Health"
        subtitle="RBSK screening, IMNCI, severe and moderate malnutrition tracking."
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {childHealth.kpis.map((k) => <KpiCard {...k} key={k.key} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-3">
          <div className="mb-3 text-sm font-medium">SAM & MAM trend (children)</div>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={childHealth.growthTrend}>
                <defs>
                  <linearGradient id="sam" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="mam" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--warning))" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(var(--warning))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="sam" stroke="hsl(var(--destructive))" fill="url(#sam)" />
                <Area type="monotone" dataKey="mam" stroke="hsl(var(--warning))" fill="url(#mam)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-2">
          <div className="mb-3 text-sm font-medium">RBSK conditions identified</div>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={childHealth.rbskConditions} layout="vertical" margin={{ left: 16 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis type="number" fontSize={12} />
                <YAxis type="category" dataKey="name" fontSize={12} width={100} />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

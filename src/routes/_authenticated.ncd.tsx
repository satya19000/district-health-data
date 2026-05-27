import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { ncd } from "@/lib/sample-data";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";

export const Route = createFileRoute("/_authenticated/ncd")({
  component: NCDPage,
});

function NCDPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Programs · NP-NCD"
        title="Non-Communicable Diseases"
        subtitle="Population-based screening for hypertension, diabetes and common cancers (30+)."
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ncd.kpis.map((k) => <KpiCard {...k} key={k.key} />)}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-3">
          <div className="mb-3 text-sm font-medium">Screening volume vs positive cases</div>
          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={ncd.screeningTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="screened" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="positive" stroke="hsl(var(--destructive))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-2">
          <div className="mb-3 text-sm font-medium">Cancer screening (oral / breast / cervical)</div>
          <div className="space-y-3">
            {ncd.cancerScreen.map((c) => {
              const rate = ((c.suspected / c.screened) * 100).toFixed(2);
              return (
                <div key={c.type} className="rounded-xl border p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{c.type}</span>
                    <span className="text-xs text-muted-foreground">{rate}% suspected</span>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Screened {c.screened.toLocaleString()} · Suspected {c.suspected.toLocaleString()}
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: `${Math.min(100, Number(rate) * 20)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

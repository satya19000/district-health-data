import { createFileRoute } from "@tanstack/react-router";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Cell } from "recharts";
import { KpiCard } from "@/components/kpi-card";
import { PageHeader } from "@/components/page-header";
import { monthlyTrends, anmPerformance } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/maternal")({
  component: Maternal,
});

function Maternal() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Programs" title="Maternal Health" subtitle="ANC, JSY, high-risk pregnancies and institutional deliveries." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="ANC 1st Trimester" value={82.1} unit="%" target={90} trend={+1.8} tone="warning" />
        <KpiCard label="ANC 4+ Coverage" value={78.4} unit="%" target={90} trend={+2.1} tone="warning" />
        <KpiCard label="High-Risk Pregnancies" value={1284} trend={+42} tone="danger" />
        <KpiCard label="Institutional Deliveries" value={94.1} unit="%" target={95} trend={+0.5} tone="success" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
          <h3 className="text-sm font-semibold">ANC 4+ coverage trend</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" fontSize={12} stroke="hsl(var(--muted-foreground))" />
                <YAxis fontSize={12} stroke="hsl(var(--muted-foreground))" domain={[60, 100]} />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Line type="monotone" dataKey="anc" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
          <h3 className="text-sm font-semibold">High-risk pregnancy growth</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" fontSize={12} stroke="hsl(var(--muted-foreground))" />
                <YAxis fontSize={12} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Bar dataKey="hr" radius={[6, 6, 0, 0]} fill="#ec4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
        <h3 className="text-sm font-semibold">ANM performance</h3>
        <div className="mt-3 overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-3 py-2 text-left">ANM</th>
                <th className="px-3 py-2 text-left">PHC</th>
                <th className="px-3 py-2 text-right">Coverage %</th>
                <th className="px-3 py-2 text-right">Due beneficiaries</th>
                <th className="px-3 py-2 text-right">High-risk</th>
              </tr>
            </thead>
            <tbody>
              {anmPerformance.map(a => (
                <tr key={a.name} className="border-t">
                  <td className="px-3 py-2 font-medium">{a.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{a.phc}</td>
                  <td className="px-3 py-2 text-right tabular-nums">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                      a.coverage >= 90 ? "bg-success/15 text-success" :
                      a.coverage >= 75 ? "bg-warning/15 text-warning-foreground" :
                      "bg-destructive/15 text-destructive"
                    }`}>{a.coverage}</span>
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums">{a.due}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{a.hr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

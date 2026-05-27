import { createFileRoute } from "@tanstack/react-router";
import { Users, UserCheck, UserX, GraduationCap } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from "recharts";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { workforce, anmPerformance } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/workforce")({
  component: WorkforcePage,
});

function WorkforcePage() {
  const fillRate = (workforce.active / workforce.total) * 100;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Workforce"
        subtitle="Staffing, training and field-level performance across the district."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Total sanctioned" value={workforce.total} unit="" target={workforce.total} trend={0} tone="success" />
        <KpiCard label="Active on-duty" value={workforce.active} unit="" target={workforce.total} trend={+12} tone="success" />
        <KpiCard label="On leave" value={workforce.onLeave} unit="" target={50} trend={+4} tone="warning" />
        <KpiCard label="Vacant posts" value={workforce.vacant} unit="" target={0} trend={-3} tone="danger" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-2">
          <h3 className="text-sm font-semibold">Cadre-wise staffing</h3>
          <p className="text-xs text-muted-foreground">Sanctioned vs filled positions</p>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workforce.byCadre} margin={{ left: -10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="cadre" stroke="hsl(var(--muted-foreground))" fontSize={11} angle={-12} dy={10} height={60} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 12 }} />
                <Bar dataKey="sanctioned" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="filled" radius={[4, 4, 0, 0]}>
                  {workforce.byCadre.map((c, i) => {
                    const pct = (c.filled / c.sanctioned) * 100;
                    return <Cell key={i} fill={pct > 92 ? "#10b981" : pct > 85 ? "#f59e0b" : "#ef4444"} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold">Training due</h3>
          </div>
          <div className="mt-3 space-y-2">
            {workforce.trainingDue.map(t => (
              <div key={t.name} className="flex items-center justify-between rounded-xl border p-3">
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-[11px] text-muted-foreground">Due {t.deadline}</div>
                </div>
                <span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-semibold text-warning-foreground">
                  {t.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
        <h3 className="text-sm font-semibold">ANM field performance</h3>
        <p className="text-xs text-muted-foreground">Coverage, overdue visits, and high-risk caseload</p>
        <div className="mt-4 overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-3 py-2 text-left">ANM</th>
                <th className="px-3 py-2 text-left">PHC</th>
                <th className="px-3 py-2 text-right">Coverage %</th>
                <th className="px-3 py-2 text-right">Due visits</th>
                <th className="px-3 py-2 text-right">High-risk</th>
                <th className="px-3 py-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {anmPerformance.map(a => (
                <tr key={a.name} className="border-t">
                  <td className="px-3 py-2 font-medium">{a.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{a.phc}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{a.coverage}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{a.due}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{a.hr}</td>
                  <td className="px-3 py-2 text-right">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                      a.coverage > 90 ? "bg-success/15 text-success" :
                      a.coverage > 75 ? "bg-warning/15 text-warning-foreground" :
                      "bg-destructive/15 text-destructive"
                    }`}>
                      {a.coverage > 90 ? "On track" : a.coverage > 75 ? "Watch" : "Action"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

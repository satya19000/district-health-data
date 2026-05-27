import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Bell, Download, Users, Building2, HeartPulse, FileText } from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";
import { KpiCard } from "@/components/kpi-card";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  districtSummary, kpis, monthlyTrends, programMix, phcRanking, mandalHeat, alerts,
} from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
});

const chartColors = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];
const pieColors = ["#6366f1", "#ec4899", "#06b6d4", "#10b981", "#f59e0b", "#8b5cf6"];

function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Health Intelligence"
        title="Command Center"
        subtitle="Unified, real-time view across all public health programs in the district."
        actions={
          <>
            <Button variant="outline" size="sm"><FileText className="mr-2 h-4 w-4" />Review report</Button>
            <Button size="sm"><Download className="mr-2 h-4 w-4" />Export</Button>
          </>
        }
      />

      {/* Alert banner */}
      <div className="flex flex-col gap-2 rounded-2xl border border-destructive/20 bg-destructive/5 p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-destructive/15 text-destructive">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold">3 critical signals need attention</div>
            <p className="text-xs text-muted-foreground">Dengue outbreak signal · 12 overdue ANC4 · Immunization drop in Kandukur</p>
          </div>
        </div>
        <Button size="sm" variant="outline" className="self-start md:self-auto"><Bell className="mr-2 h-4 w-4" />View all alerts</Button>
      </div>

      {/* Top-line population */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <SummaryStat icon={Users} label="Population" value={districtSummary.population.toLocaleString()} />
        <SummaryStat icon={Building2} label="PHCs / Sub-centres" value={`${districtSummary.phcs} / ${districtSummary.subCenters}`} />
        <SummaryStat icon={HeartPulse} label="ANMs / ASHAs" value={`${districtSummary.anms} / ${districtSummary.ashas}`} />
        <SummaryStat icon={FileText} label="Pending reports" value={districtSummary.pendingReports} tone="warning" />
      </div>

      {/* KPI grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map(k => (
          <KpiCard key={k.key} label={k.label} value={k.value} unit={k.unit} trend={k.trend} target={k.target} tone={k.tone} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-2">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h3 className="text-sm font-semibold">Program coverage trend</h3>
              <p className="text-xs text-muted-foreground">ANC, Immunization, TB · last 7 months</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrends} margin={{ left: -10, right: 10, top: 10 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ec4899" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 12 }} />
                <Legend />
                <Area type="monotone" dataKey="anc" stroke="#6366f1" fill="url(#g1)" name="ANC 4+" />
                <Area type="monotone" dataKey="immunization" stroke="#ec4899" fill="url(#g2)" name="Immunization" />
                <Area type="monotone" dataKey="tb" stroke="#10b981" fill="url(#g3)" name="TB success" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
          <h3 className="text-sm font-semibold">Program mix</h3>
          <p className="text-xs text-muted-foreground">Share of active caseload</p>
          <div className="mt-2 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={programMix} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                  {programMix.map((_, i) => <Cell key={i} fill={pieColors[i % pieColors.length]} />)}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* PHC ranking + alerts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)] lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">PHC performance ranking</h3>
              <p className="text-xs text-muted-foreground">Composite score across all programs</p>
            </div>
            <Button variant="ghost" size="sm">View all</Button>
          </div>
          <div className="overflow-hidden rounded-xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left">PHC</th>
                  <th className="px-3 py-2 text-left">Mandal</th>
                  <th className="px-3 py-2 text-right">ANC %</th>
                  <th className="px-3 py-2 text-right">Imm %</th>
                  <th className="px-3 py-2 text-right">Score</th>
                </tr>
              </thead>
              <tbody>
                {phcRanking.map(p => (
                  <tr key={p.name} className="border-t">
                    <td className="px-3 py-2 font-medium">{p.name}</td>
                    <td className="px-3 py-2 text-muted-foreground">{p.mandal}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{p.anc}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{p.imm}</td>
                    <td className="px-3 py-2 text-right">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                        p.status === "good" ? "bg-success/15 text-success" :
                        p.status === "warn" ? "bg-warning/15 text-warning-foreground" :
                        "bg-destructive/15 text-destructive"
                      }`}>{p.score}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
          <h3 className="text-sm font-semibold">Live alerts</h3>
          <p className="text-xs text-muted-foreground">Automatic anomaly detection</p>
          <div className="mt-3 space-y-2">
            {alerts.map(a => (
              <div key={a.id} className="flex items-start gap-3 rounded-xl border p-3">
                <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                  a.level === "danger" ? "bg-destructive" :
                  a.level === "warning" ? "bg-warning" : "bg-primary"
                }`} />
                <div className="flex-1">
                  <div className="text-sm font-medium leading-tight">{a.title}</div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mandal heatmap (bar) */}
      <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
        <h3 className="text-sm font-semibold">Mandal-wise high-risk index</h3>
        <p className="text-xs text-muted-foreground">Higher value = more at-risk caseload + lower coverage</p>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mandalHeat} margin={{ left: -10, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="mandal" stroke="hsl(var(--muted-foreground))" fontSize={11} angle={-15} dy={10} height={50} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 12 }} />
              <Bar dataKey="risk" radius={[6, 6, 0, 0]}>
                {mandalHeat.map((m, i) => (
                  <Cell key={i} fill={m.risk > 60 ? "#ef4444" : m.risk > 35 ? "#f59e0b" : "#10b981"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function SummaryStat({ icon: Icon, label, value, tone }: { icon: any; label: string; value: string | number; tone?: "warning" }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-card p-4 shadow-[var(--shadow-soft)]">
      <div className={`grid h-11 w-11 place-items-center rounded-xl ${tone === "warning" ? "bg-warning/15 text-warning-foreground" : "bg-primary/10 text-primary"}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-lg font-semibold tracking-tight">{value}</div>
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { alerts } from "@/lib/sample-data";

export const Route = createFileRoute("/_authenticated/alerts")({
  component: () => (
    <div className="space-y-6">
      <PageHeader eyebrow="Operations" title="Smart Alerts" subtitle="Automated anomaly detection across all programs." />
      <div className="space-y-2">
        {alerts.map(a => (
          <div key={a.id} className="flex items-start gap-3 rounded-2xl border bg-card p-4 shadow-[var(--shadow-soft)]">
            <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
              a.level === "danger" ? "bg-destructive" : a.level === "warning" ? "bg-warning" : "bg-primary"
            }`} />
            <div className="flex-1">
              <div className="font-medium">{a.title}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
});

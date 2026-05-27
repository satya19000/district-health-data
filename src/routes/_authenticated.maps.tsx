import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { GeoMap } from "@/components/geo-map";

export const Route = createFileRoute("/_authenticated/maps")({
  component: GeoPage,
});

type Layer = "risk" | "anc" | "imm";

function GeoPage() {
  const [layer, setLayer] = useState<Layer>("risk");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Geo Analytics"
        subtitle="Mandal-level risk index and program coverage across the district."
      />

      <div className="flex flex-wrap gap-2">
        {([
          { k: "risk", label: "Risk index" },
          { k: "anc", label: "ANC coverage" },
          { k: "imm", label: "Immunization coverage" },
        ] as { k: Layer; label: string }[]).map(t => (
          <button
            key={t.k}
            onClick={() => setLayer(t.k)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              layer === t.k ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary/40"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border shadow-[var(--shadow-soft)]">
        <GeoMap layer={layer} />
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <Legend label="High concern" color="#ef4444" hint={layer === "risk" ? "Risk > 60" : "Coverage < 70%"} />
        <Legend label="Watch" color="#f59e0b" hint={layer === "risk" ? "Risk 35-60" : "Coverage 70-85%"} />
        <Legend label="On track" color="#10b981" hint={layer === "risk" ? "Risk < 35" : "Coverage > 85%"} />
      </div>
    </div>
  );
}

function Legend({ label, color, hint }: { label: string; color: string; hint: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-card p-3">
      <span className="h-3 w-3 rounded-full" style={{ background: color }} />
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-[11px] text-muted-foreground">{hint}</div>
      </div>
    </div>
  );
}

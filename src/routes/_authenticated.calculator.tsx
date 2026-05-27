import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/_authenticated/calculator")({
  component: Calc,
});

function Calc() {
  const [deaths, setDeaths] = useState(120);
  const [births, setBirths] = useState(130000);
  const [infDeaths, setInfDeaths] = useState(3120);
  const mmr = births ? ((deaths / births) * 100000).toFixed(1) : "—";
  const imr = births ? ((infDeaths / births) * 1000).toFixed(1) : "—";

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Tools" title="Public Health Calculator" subtitle="Quick MMR / IMR / incidence calculations for review meetings." />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
          <h3 className="mb-3 text-sm font-semibold">MMR — Maternal Mortality Ratio</h3>
          <div className="space-y-3">
            <div><Label>Maternal deaths</Label><Input type="number" value={deaths} onChange={(e) => setDeaths(+e.target.value)} /></div>
            <div><Label>Live births</Label><Input type="number" value={births} onChange={(e) => setBirths(+e.target.value)} /></div>
            <div className="rounded-xl bg-primary/10 p-4 text-center">
              <div className="text-xs text-muted-foreground">MMR per 100,000 live births</div>
              <div className="text-3xl font-semibold text-primary">{mmr}</div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
          <h3 className="mb-3 text-sm font-semibold">IMR — Infant Mortality Rate</h3>
          <div className="space-y-3">
            <div><Label>Infant deaths (under 1y)</Label><Input type="number" value={infDeaths} onChange={(e) => setInfDeaths(+e.target.value)} /></div>
            <div><Label>Live births</Label><Input type="number" value={births} onChange={(e) => setBirths(+e.target.value)} /></div>
            <div className="rounded-xl bg-accent/10 p-4 text-center">
              <div className="text-xs text-muted-foreground">IMR per 1,000 live births</div>
              <div className="text-3xl font-semibold text-accent">{imr}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

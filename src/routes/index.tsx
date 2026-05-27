import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { Activity, BarChart3, Sparkles, Shield, Upload, Map } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen" />;
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-[var(--shadow-glow)]">
            <Activity className="h-5 w-5" />
          </div>
          <span className="font-semibold tracking-tight">DH Command</span>
        </div>
        <Link to="/login" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
          Sign in
        </Link>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-24 pt-10 md:pt-20">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
          <Sparkles className="h-3.5 w-3.5" /> AI-powered public health intelligence
        </div>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
          Your district's health programs, in <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">one command center.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
          Unified monitoring, comparison and AI-driven insights across HMIS, RCH, NTEP, NCD and immunization data — built for District Medical & Health Officers and program teams.
        </p>
        <div className="mt-7 flex gap-3">
          <Link to="/login" className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
            Open command center
          </Link>
          <a href="#features" className="rounded-md border bg-card px-5 py-2.5 text-sm font-medium hover:bg-muted">
            See what's inside
          </a>
        </div>

        <div id="features" className="mt-20 grid gap-4 md:grid-cols-3">
          {[
            { icon: BarChart3, title: "Master Command Center", desc: "Live KPIs across ANC, immunization, TB, NCD, nutrition — with trend, target and PHC ranking." },
            { icon: Sparkles, title: "AI Insights Co-pilot", desc: "Ask in plain English: 'low ANC coverage PHCs', 'draft TB review report', 'high-risk mandals'." },
            { icon: Upload, title: "Smart Data Import", desc: "Drag-drop Excel/CSV/PDF uploads with auto column mapping, OCR, validation and dedup." },
            { icon: Map, title: "Geo Heatmaps", desc: "Mandal-wise disease hotspots, immunization gap maps, high-risk area detection." },
            { icon: Shield, title: "Role-based & Audited", desc: "DMHO, Program Officer, Medical Officer, PHC Admin — every action logged." },
            { icon: Activity, title: "Workforce Tracking", desc: "ANM and ASHA performance, due-lists, coverage gaps, village-level indicators." },
          ].map(f => (
            <div key={f.title} className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

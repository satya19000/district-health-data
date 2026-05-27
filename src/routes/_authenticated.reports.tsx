import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";

const reports = [
  { name: "Monthly District Review", desc: "PPT for Collector review meeting", date: "Nov 2026" },
  { name: "Maternal Health Summary", desc: "ANC, JSY, high-risk caseload", date: "Nov 2026" },
  { name: "Immunization Performance", desc: "Antigen-wise coverage", date: "Nov 2026" },
  { name: "TB Quarterly", desc: "NTEP cascade & outcomes", date: "Q3 2026" },
];

export const Route = createFileRoute("/_authenticated/reports")({
  component: () => (
    <div className="space-y-6">
      <PageHeader eyebrow="Operations" title="Reports" subtitle="Generate review-ready PDFs, Excel and PowerPoint decks." />
      <div className="grid gap-3 md:grid-cols-2">
        {reports.map(r => (
          <div key={r.name} className="flex items-start justify-between rounded-2xl border bg-card p-4 shadow-[var(--shadow-soft)]">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <div className="font-medium">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.desc} · {r.date}</div>
              </div>
            </div>
            <Button size="sm" variant="outline"><Download className="mr-2 h-3.5 w-3.5" />Export</Button>
          </div>
        ))}
      </div>
    </div>
  ),
});

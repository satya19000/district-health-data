import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { Upload, FileSpreadsheet, FileText, X, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/import")({
  component: ImportPage,
});

type ParsedFile = {
  id: string;
  name: string;
  size: number;
  kind: "csv" | "xlsx" | "pdf" | "other";
  rows?: number;
  cols?: string[];
  preview?: Record<string, any>[];
  status: "parsing" | "ready" | "error";
  error?: string;
};

const fmt = (b: number) => b < 1024 ? `${b} B` : b < 1024*1024 ? `${(b/1024).toFixed(1)} KB` : `${(b/1024/1024).toFixed(2)} MB`;

function detect(name: string): ParsedFile["kind"] {
  const n = name.toLowerCase();
  if (n.endsWith(".csv")) return "csv";
  if (n.endsWith(".xlsx") || n.endsWith(".xls")) return "xlsx";
  if (n.endsWith(".pdf")) return "pdf";
  return "other";
}

function ImportPage() {
  const [files, setFiles] = useState<ParsedFile[]>([]);
  const [drag, setDrag] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const ingest = useCallback(async (fileList: FileList | File[]) => {
    const arr = Array.from(fileList);
    for (const f of arr) {
      const id = crypto.randomUUID();
      const kind = detect(f.name);
      const base: ParsedFile = { id, name: f.name, size: f.size, kind, status: "parsing" };
      setFiles(prev => [base, ...prev]);
      setActive(id);

      try {
        if (kind === "csv") {
          const text = await f.text();
          const parsed = Papa.parse<Record<string, any>>(text, { header: true, skipEmptyLines: true });
          const rows = parsed.data;
          const cols = parsed.meta.fields ?? [];
          setFiles(prev => prev.map(x => x.id === id ? { ...x, status: "ready", rows: rows.length, cols, preview: rows.slice(0, 10) } : x));
        } else if (kind === "xlsx") {
          const buf = await f.arrayBuffer();
          const wb = XLSX.read(buf, { type: "array" });
          const sheet = wb.Sheets[wb.SheetNames[0]];
          const rows = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, { defval: "" });
          const cols = rows.length ? Object.keys(rows[0]) : [];
          setFiles(prev => prev.map(x => x.id === id ? { ...x, status: "ready", rows: rows.length, cols, preview: rows.slice(0, 10) } : x));
        } else {
          setFiles(prev => prev.map(x => x.id === id ? { ...x, status: "ready" } : x));
        }
      } catch (e: any) {
        setFiles(prev => prev.map(x => x.id === id ? { ...x, status: "error", error: e?.message ?? "Parse failed" } : x));
      }
    }
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDrag(false);
    if (e.dataTransfer.files?.length) ingest(e.dataTransfer.files);
  };

  const current = files.find(f => f.id === active) ?? files[0];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Data Import Engine"
        subtitle="Drag-drop CSV / Excel / PDF. We parse, preview, and stage rows for validation."
      />

      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
          drag ? "border-primary bg-primary/5" : "border-border bg-card"
        }`}
      >
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-[var(--shadow-glow)]">
          <Upload className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-semibold">Drop files to ingest</h3>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          HMIS exports, immunization registers, RCH portal dumps, lab reports. CSV, XLSX, XLS, PDF — up to 20MB each.
        </p>
        <label className="mt-4">
          <input
            type="file"
            multiple
            accept=".csv,.xlsx,.xls,.pdf"
            className="hidden"
            onChange={(e) => e.target.files && ingest(e.target.files)}
          />
          <span className="inline-flex cursor-pointer items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
            Browse files
          </span>
        </label>
      </div>

      {files.length > 0 && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2 lg:col-span-1">
            <h3 className="text-sm font-semibold">Uploaded files</h3>
            {files.map(f => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                  current?.id === f.id ? "border-primary bg-primary/5" : "bg-card hover:border-primary/40"
                }`}
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-muted">
                  {f.kind === "xlsx" ? <FileSpreadsheet className="h-4 w-4 text-success" /> :
                   f.kind === "csv" ? <FileText className="h-4 w-4 text-primary" /> :
                   <FileText className="h-4 w-4 text-muted-foreground" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{f.name}</div>
                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span>{fmt(f.size)}</span>
                    {f.rows !== undefined && <span>· {f.rows} rows</span>}
                    {f.status === "parsing" && <span className="text-primary">parsing…</span>}
                    {f.status === "ready" && <CheckCircle2 className="h-3 w-3 text-success" />}
                    {f.status === "error" && <AlertCircle className="h-3 w-3 text-destructive" />}
                  </div>
                </div>
                <X
                  className="h-3.5 w-3.5 shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={(e) => { e.stopPropagation(); setFiles(p => p.filter(x => x.id !== f.id)); }}
                />
              </button>
            ))}
          </div>

          <div className="lg:col-span-2">
            {current && (
              <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold">{current.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {current.kind.toUpperCase()} · {fmt(current.size)}
                      {current.rows !== undefined && ` · ${current.rows} rows · ${current.cols?.length} columns`}
                    </p>
                  </div>
                  {current.status === "ready" && current.preview && (
                    <Button size="sm"><Sparkles className="mr-2 h-3.5 w-3.5" />AI map columns</Button>
                  )}
                </div>

                {current.status === "parsing" && (
                  <div className="py-10 text-center text-sm text-muted-foreground">Parsing file…</div>
                )}
                {current.status === "error" && (
                  <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                    {current.error}
                  </div>
                )}
                {current.status === "ready" && current.preview && current.preview.length > 0 && (
                  <div className="overflow-auto rounded-xl border">
                    <table className="w-full text-xs">
                      <thead className="bg-muted/40 text-[10px] uppercase tracking-wider text-muted-foreground">
                        <tr>
                          {current.cols!.slice(0, 8).map(c => (
                            <th key={c} className="px-3 py-2 text-left font-medium">{c}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {current.preview.map((row, i) => (
                          <tr key={i} className="border-t">
                            {current.cols!.slice(0, 8).map(c => (
                              <td key={c} className="max-w-[180px] truncate px-3 py-2 tabular-nums">
                                {String(row[c] ?? "")}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {current.cols!.length > 8 && (
                      <div className="border-t bg-muted/20 px-3 py-2 text-[11px] text-muted-foreground">
                        +{current.cols!.length - 8} more columns · showing first 10 rows
                      </div>
                    )}
                  </div>
                )}
                {current.status === "ready" && current.kind === "pdf" && (
                  <div className="rounded-lg border bg-muted/20 p-4 text-sm text-muted-foreground">
                    PDF received. OCR + table extraction pipeline runs server-side (v1.1).
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: number | string;
  unit?: string;
  trend?: number;
  target?: number;
  tone?: "success" | "warning" | "danger" | "default";
  hint?: string;
}

const toneRing: Record<NonNullable<Props["tone"]>, string> = {
  success: "ring-success/30 bg-success/5",
  warning: "ring-warning/30 bg-warning/5",
  danger: "ring-destructive/30 bg-destructive/5",
  default: "ring-border bg-card",
};
const toneDot: Record<NonNullable<Props["tone"]>, string> = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-destructive",
  default: "bg-muted-foreground",
};

export function KpiCard({ label, value, unit, trend, target, tone = "default", hint }: Props) {
  const up = (trend ?? 0) >= 0;
  return (
    <div className={cn("relative rounded-2xl p-4 ring-1 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5", toneRing[tone])}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <span className={cn("h-1.5 w-1.5 rounded-full", toneDot[tone])} />
          {label}
        </div>
        {typeof trend === "number" && (
          <div className={cn("flex items-center gap-0.5 text-[11px] font-medium", up ? "text-success" : "text-destructive")}>
            {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {Math.abs(trend)}
            {unit === "%" ? "pp" : ""}
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-1">
        <div className="text-3xl font-semibold tracking-tight">
          {typeof value === "number" ? value.toLocaleString() : value}
        </div>
        {unit && <div className="text-sm text-muted-foreground">{unit}</div>}
      </div>
      {(target !== undefined || hint) && (
        <div className="mt-1 text-[11px] text-muted-foreground">
          {hint ?? (target ? `Target ${target}${unit ?? ""}` : null)}
        </div>
      )}
    </div>
  );
}

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: number | string;
  icon: LucideIcon;
  hint?: string;
  tone?: "primary" | "success" | "warning" | "accent";
};

const tones: Record<NonNullable<Props["tone"]>, string> = {
  primary: "from-primary to-primary-glow",
  success: "from-[oklch(0.65_0.18_155)] to-[oklch(0.75_0.16_175)]",
  warning: "from-[oklch(0.78_0.16_75)] to-[oklch(0.72_0.2_45)]",
  accent: "from-[oklch(0.6_0.22_315)] to-[oklch(0.7_0.2_345)]",
};

export function StatCard({ label, value, icon: Icon, hint, tone = "primary" }: Props) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-border bg-card p-5"
    >
      <div
        className={cn(
          "absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br opacity-20",
          tones[tone],
        )}
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
          {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white",
            tones[tone],
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
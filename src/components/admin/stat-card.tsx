import type { LucideIcon } from "lucide-react";

import { formatNaira } from "@/lib/utils";

const tones = {
  default: "bg-secondary text-primary",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-rose-50 text-rose-700",
  info: "bg-blue-50 text-blue-700"
};

export function StatCard({
  label,
  value,
  currency,
  icon: Icon,
  tone = "default"
}: {
  label: string;
  value: number;
  currency?: boolean;
  icon: LucideIcon;
  tone?: keyof typeof tones;
}) {
  return (
    <article className="rounded-2xl border bg-white p-5 transition hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_12px_35px_rgba(20,54,41,0.07)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            {currency ? formatNaira(value) : value.toLocaleString()}
          </p>
        </div>
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon className="h-5 w-5" aria-hidden />
        </span>
      </div>
    </article>
  );
}

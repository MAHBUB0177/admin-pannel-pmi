import Card from "@/components/ui/Card";
import clsx from "clsx";

export default function KpiCard({
  title,
  value,
  hint,
  icon: Icon,
  tone = "default",
}) {
  const tones = {
    default: "bg-slate-100 text-slate-700",
    red: "bg-red-50 text-[var(--accent)]",
    green: "bg-emerald-50 text-emerald-700",
    blue: "bg-sky-50 text-sky-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <Card className="flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {title}
        </p>
        <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          {value}
        </p>
        {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
      </div>
      {Icon ? (
        <div
          className={clsx(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            tones[tone] || tones.default,
          )}
        >
          <Icon size={18} />
        </div>
      ) : null}
    </Card>
  );
}

import clsx from "clsx";

const tones = {
  default: "bg-slate-100 text-slate-700",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
  info: "bg-sky-50 text-sky-700",
  muted: "bg-slate-50 text-slate-500",
};

export default function Badge({ children, tone = "default", className }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        tones[tone] || tones.default,
        className,
      )}
    >
      {children}
    </span>
  );
}

export function statusTone(status) {
  const s = String(status || "").toLowerCase();
  if (["active", "approved", "completed", "paid", "delivered", "success"].includes(s))
    return "success";
  if (["pending", "processing", "draft"].includes(s)) return "warning";
  if (["rejected", "cancelled", "canceled", "failed", "inactive", "banned"].includes(s))
    return "danger";
  return "default";
}

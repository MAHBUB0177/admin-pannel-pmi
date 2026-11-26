"use client";

import clsx from "clsx";

export default function StatusToggle({ checked, onChange, disabled, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={clsx(
        "inline-flex items-center gap-2 disabled:opacity-50",
        disabled && "cursor-not-allowed",
      )}
    >
      <span
        className={clsx(
          "relative h-5 w-9 rounded-full transition-colors",
          checked ? "bg-emerald-500" : "bg-slate-300",
        )}
      >
        <span
          className={clsx(
            "absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
            checked && "translate-x-4",
          )}
        />
      </span>
      {label ? (
        <span className="text-xs font-medium text-slate-600">{label}</span>
      ) : null}
    </button>
  );
}

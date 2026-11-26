"use client";

import clsx from "clsx";

export default function Input({
  label,
  error,
  className,
  id,
  type = "text",
  ...props
}) {
  const inputId = id || props.name;
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      {label ? (
        <span className="font-medium text-slate-700">{label}</span>
      ) : null}
      <input
        id={inputId}
        type={type}
        className={clsx(
          "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15",
          error && "border-red-400 focus:border-red-500 focus:ring-red-500/15",
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}

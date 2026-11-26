"use client";

import clsx from "clsx";

export default function Select({
  label,
  error,
  className,
  id,
  options = [],
  placeholder,
  ...props
}) {
  const selectId = id || props.name;
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      {label ? (
        <span className="font-medium text-slate-700">{label}</span>
      ) : null}
      <select
        id={selectId}
        className={clsx(
          "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-slate-900 outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15",
          error && "border-red-400",
          className,
        )}
        {...props}
      >
        {placeholder ? (
          <option value="">{placeholder}</option>
        ) : null}
        {options.map((opt) => {
          const value = typeof opt === "object" ? opt.value : opt;
          const labelText = typeof opt === "object" ? opt.label : opt;
          return (
            <option key={String(value)} value={value}>
              {labelText}
            </option>
          );
        })}
      </select>
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}

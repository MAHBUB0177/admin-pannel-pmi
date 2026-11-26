// "use client";

// import clsx from "clsx";

// const variants = {
//   primary:
//     "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] shadow-sm",
//   secondary:
//     "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
//   ghost: "bg-transparent text-slate-600 hover:bg-slate-100",
//   danger: "bg-red-600 text-white hover:bg-red-700",
//   success: "bg-emerald-600 text-white hover:bg-emerald-700",
// };

// const sizes = {
//   sm: "h-8 px-3 text-xs",
//   md: "h-10 px-4 text-sm",
//   lg: "h-11 px-5 text-sm",
// };

// export default function Button({
//   children,
//   className,
//   variant = "primary",
//   size = "md",
//   type = "button",
//   disabled,
//   loading,
//   ...props
// }) {
//   return (
//     <button
//       type={type}
//       disabled={disabled || loading}
//       className={clsx(
//         "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
//         variants[variant],
//         sizes[size],
//         className,
//       )}
//       {...props}
//     >
//       {loading ? "Please wait…" : children}
//     </button>
//   );
// }

"use client";

import clsx from "clsx";

const variants = {
  primary:
    "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] shadow-sm hover:shadow-md",
  secondary:
    "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:shadow-md",
  ghost: "bg-transparent text-slate-600 hover:bg-slate-100",
  danger: "bg-red-600 text-white hover:bg-red-700 hover:shadow-md",
  success: "bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-md",
};

const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-sm",
};

export default function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  type = "button",
  disabled,
  loading,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium cursor-pointer",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-0.5 hover:scale-[1.02]",
        "active:translate-y-0 active:scale-[0.98]",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}

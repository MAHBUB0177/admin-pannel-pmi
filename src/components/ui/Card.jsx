import clsx from "clsx";

export default function Card({ children, className, padding = true }) {
  return (
    <div
      className={clsx(
        "rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)]",
        padding && "p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

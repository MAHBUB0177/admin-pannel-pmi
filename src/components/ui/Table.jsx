import clsx from "clsx";

export default function Table({ columns = [], rows = [], rowKey = "id", empty }) {
  if (!rows.length) {
    return empty || null;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/80">
            {columns.map((col) => (
              <th
                key={col.key}
                className={clsx(
                  "px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500",
                  col.className,
                )}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={row[rowKey] ?? idx}
              className="border-b border-slate-100 last:border-0 hover:bg-slate-50/60"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={clsx("px-4 py-3 text-slate-700", col.cellClassName)}
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

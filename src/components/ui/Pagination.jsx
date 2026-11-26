"use client";

import Button from "./Button";

export default function Pagination({
  page = 1,
  totalPages = 1,
  onChange,
  total,
}) {
  if (totalPages <= 1 && !total) return null;

  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <p className="text-xs text-slate-500">
        {total != null ? `${total} total` : null}
        {totalPages > 1 ? ` · Page ${page} of ${totalPages}` : null}
      </p>
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          disabled={page <= 1}
          onClick={() => onChange?.(page - 1)}
        >
          Previous
        </Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={page >= totalPages}
          onClick={() => onChange?.(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

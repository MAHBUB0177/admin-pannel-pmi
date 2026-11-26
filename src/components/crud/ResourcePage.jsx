"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Pencil, Trash2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Table from "@/components/ui/Table";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import Badge, { statusTone } from "@/components/ui/Badge";
import StatusToggle from "@/components/ui/StatusToggle";
import ImageUpload from "@/components/ui/ImageUpload";
import { normalizeList } from "@/lib/list";

/**
 * Generic CRUD resource page.
 * fields: [{ name, label, type: 'text'|'textarea'|'number'|'select'|'checkbox'|'image', options?, required? }]
 * columns: table columns; if omitted, derived from fields
 */
export default function ResourcePage({
  title,
  description,
  endpoint,
  fields = [],
  columns: columnsProp,
  idKey = "id",
  createLabel = "Add New",
  transformForm,
  transformPayload,
  canCreate = true,
  canEdit = true,
  canDelete = true,
  extraActions,
  mapRowActions,
  query = {},
}) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const emptyForm = useMemo(() => {
    const base = {};
    fields.forEach((f) => {
      base[f.name] = f.type === "checkbox" ? false : f.defaultValue ?? "";
    });
    return base;
  }, [fields]);

  const queryKey = JSON.stringify(query || {});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        per_page: "20",
        limit: "20",
      });
      const parsed = JSON.parse(queryKey || "{}");
      Object.entries(parsed).forEach(([k, v]) => {
        if (v != null && v !== "") params.set(k, String(v));
      });
      const data = await api(`${endpoint}?${params.toString()}`);
      const list = normalizeList(data);
      setRows(list.items);
      setTotal(list.total);
      setTotalPages(list.totalPages || 1);
    } catch (err) {
      toast.error(err.message || "Failed to load");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [endpoint, page, queryKey]);

  useEffect(() => {
    load();
  }, [load]);

  function openCreate() {
    setEditing(null);
    setForm({ ...emptyForm });
    setOpen(true);
  }

  function openEdit(row) {
    setEditing(row);
    const next = { ...emptyForm };
    fields.forEach((f) => {
      next[f.name] = row[f.name] ?? next[f.name];
    });
    setForm(transformForm ? transformForm(row, next) : next);
    setOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = transformPayload ? transformPayload({ ...form }, editing) : { ...form };
      if (editing) {
        await api(`${endpoint}/${editing[idKey]}`, { method: "PUT", body: payload });
        toast.success("Updated successfully");
      } else {
        await api(endpoint, { method: "POST", body: payload });
        toast.success("Created successfully");
      }
      setOpen(false);
      await load();
    } catch (err) {
      toast.error(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(row) {
    if (!confirm("Delete this item?")) return;
    try {
      await api(`${endpoint}/${row[idKey]}`, { method: "DELETE" });
      toast.success("Deleted");
      await load();
    } catch (err) {
      toast.error(err.message || "Delete failed");
    }
  }

  async function toggleStatus(row, next) {
    try {
      await api(`${endpoint}/${row[idKey]}`, {
        method: "PUT",
        body: { status: next },
      });
      toast.success("Status updated");
      await load();
    } catch (err) {
      toast.error(err.message || "Update failed");
    }
  }

  const columns = useMemo(() => {
    if (columnsProp) {
      return [
        ...columnsProp,
        {
          key: "_actions",
          label: "Actions",
          render: (row) => (
            <div className="flex items-center gap-1">
              {mapRowActions?.(row, { reload: load })}
              {canEdit ? (
                <Button size="sm" variant="ghost" onClick={() => openEdit(row)}>
                  <Pencil size={14} />
                </Button>
              ) : null}
              {canDelete ? (
                <Button size="sm" variant="ghost" onClick={() => handleDelete(row)}>
                  <Trash2 size={14} />
                </Button>
              ) : null}
            </div>
          ),
        },
      ];
    }

    const auto = fields.slice(0, 5).map((f) => ({
      key: f.name,
      label: f.label,
      render: (row) => {
        const val = row[f.name];
        if (f.name === "status" || f.type === "checkbox") {
          if (typeof val === "boolean") {
            return (
              <StatusToggle
                checked={val}
                onChange={(next) => toggleStatus(row, next)}
              />
            );
          }
          return <Badge tone={statusTone(val)}>{String(val ?? "—")}</Badge>;
        }
        return val == null || val === "" ? "—" : String(val);
      },
    }));

    return [
      ...auto,
      {
        key: "_actions",
        label: "Actions",
        render: (row) => (
          <div className="flex items-center gap-1">
            {mapRowActions?.(row, { reload: load })}
            {canEdit ? (
              <Button size="sm" variant="ghost" onClick={() => openEdit(row)}>
                <Pencil size={14} />
              </Button>
            ) : null}
            {canDelete ? (
              <Button size="sm" variant="ghost" onClick={() => handleDelete(row)}>
                <Trash2 size={14} />
              </Button>
            ) : null}
          </div>
        ),
      },
    ];
  }, [columnsProp, fields, canEdit, canDelete, mapRowActions, load]);

  return (
    <div>
      <PageHeader
        title={title}
        description={description}
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={load}>
              <RefreshCw size={14} />
              Refresh
            </Button>
            {extraActions}
            {canCreate ? (
              <Button size="sm" onClick={openCreate}>
                <Plus size={14} />
                {createLabel}
              </Button>
            ) : null}
          </>
        }
      />

      <Card padding={false}>
        {loading ? (
          <Spinner />
        ) : (
          <>
            <Table
              columns={columns}
              rows={rows}
              rowKey={idKey}
              empty={<EmptyState title={`No ${title.toLowerCase()} yet`} />}
            />
            <Pagination
              page={page}
              totalPages={totalPages}
              total={total}
              onChange={setPage}
            />
          </>
        )}
      </Card>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? `Edit ${title}` : `Create ${title}`}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button loading={saving} onClick={handleSubmit}>
              {editing ? "Update" : "Create"}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
          {fields.map((f) => {
            if (f.type === "textarea") {
              return (
                <label key={f.name} className="flex flex-col gap-1.5 text-sm sm:col-span-2">
                  <span className="font-medium text-slate-700">{f.label}</span>
                  <textarea
                    rows={4}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15"
                    value={form[f.name] ?? ""}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, [f.name]: e.target.value }))
                    }
                    required={f.required}
                  />
                </label>
              );
            }
            if (f.type === "select") {
              return (
                <Select
                  key={f.name}
                  label={f.label}
                  options={f.options || []}
                  value={form[f.name] ?? ""}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, [f.name]: e.target.value }))
                  }
                  required={f.required}
                  placeholder={f.placeholder || "Select…"}
                />
              );
            }
            if (f.type === "checkbox") {
              return (
                <div key={f.name} className="flex items-center pt-6">
                  <StatusToggle
                    checked={Boolean(form[f.name])}
                    onChange={(next) => setForm((s) => ({ ...s, [f.name]: next }))}
                    label={f.label}
                  />
                </div>
              );
            }
            if (f.type === "image") {
              return (
                <ImageUpload
                  key={f.name}
                  label={f.label}
                  value={form[f.name] || ""}
                  required={f.required}
                  onChange={(url) =>
                    setForm((s) => ({ ...s, [f.name]: url }))
                  }
                />
              );
            }
            return (
              <Input
                key={f.name}
                label={f.label}
                type={f.type || "text"}
                value={form[f.name] ?? ""}
                onChange={(e) =>
                  setForm((s) => ({
                    ...s,
                    [f.name]:
                      f.type === "number"
                        ? e.target.value === ""
                          ? ""
                          : Number(e.target.value)
                        : e.target.value,
                  }))
                }
                required={f.required}
                placeholder={f.placeholder}
              />
            );
          })}
        </form>
      </Modal>
    </div>
  );
}

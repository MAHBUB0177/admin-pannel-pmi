"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { RefreshCw } from "lucide-react";
import { api } from "@/lib/api";
import { normalizeList } from "@/lib/list";
import { formatDate, formatMoney } from "@/lib/format";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Table from "@/components/ui/Table";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import Modal from "@/components/ui/Modal";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import Badge, { statusTone } from "@/components/ui/Badge";

const STATUS_OPTIONS = ["pending", "paid", "completed", "cancelled"];

export default function OrderPage() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [editing, setEditing] = useState(null);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api(
        `/admin/orders?itemType=product&page=${page}&per_page=20`,
      );
      const list = normalizeList(data);
      setRows(list.items);
      setTotal(list.total);
      setTotalPages(list.totalPages);
    } catch (err) {
      toast.error(err.message || "Failed to load orders");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    load();
  }, [load]);

  async function saveStatus() {
    if (!editing) return;
    setSaving(true);
    try {
      await api(`/admin/orders/${editing.id}/status`, {
        method: "PATCH",
        body: { status },
      });
      toast.success("Order status updated");
      setEditing(null);
      await load();
    } catch (err) {
      toast.error(err.message || "Update failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Orders"
        description="Product orders and fulfillment"
        actions={
          <Button size="sm" variant="secondary" onClick={load}>
            <RefreshCw size={14} />
            Refresh
          </Button>
        }
      />
      <Card padding={false}>
        {loading ? (
          <Spinner />
        ) : (
          <>
            <Table
              rows={rows}
              empty={<EmptyState title="No product orders" />}
              columns={[
                {
                  key: "id",
                  label: "Order",
                  render: (r) => r.orderNo || r.orderNumber || r.id,
                },
                {
                  key: "customer",
                  label: "Customer",
                  render: (r) => r.user?.name || r.customerName || "—",
                },
                {
                  key: "total",
                  label: "Total",
                  render: (r) =>
                    formatMoney(r.grandTotalPrice ?? r.total ?? r.grandTotal ?? 0),
                },
                {
                  key: "status",
                  label: "Status",
                  render: (r) => (
                    <Badge tone={statusTone(r.status)}>{r.status}</Badge>
                  ),
                },
                {
                  key: "createdAt",
                  label: "Date",
                  render: (r) => formatDate(r.createdAt),
                },
                {
                  key: "actions",
                  label: "Actions",
                  render: (r) => (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setEditing(r);
                        setStatus(r.status || "pending");
                      }}
                    >
                      Update Status
                    </Button>
                  ),
                },
              ]}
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
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={`Update order ${editing?.orderNo || editing?.id || ""}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button loading={saving} onClick={saveStatus}>
              Save
            </Button>
          </>
        }
      >
        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={STATUS_OPTIONS.map((s) => ({ value: s, label: s }))}
        />
      </Modal>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { RefreshCw } from "lucide-react";
import { api } from "@/lib/api";
import { normalizeList } from "@/lib/list";
import { formatMoney } from "@/lib/format";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Table from "@/components/ui/Table";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Modal from "@/components/ui/Modal";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";

export default function InventoryPage() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [editing, setEditing] = useState(null);
  const [quantity, setQuantity] = useState(0);
  const [availability, setAvailability] = useState("in_stock");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api(`/admin/products?page=${page}&per_page=20`);
      const list = normalizeList(data);
      setRows(list.items);
      setTotal(list.total);
      setTotalPages(list.totalPages);
    } catch (err) {
      toast.error(err.message || "Failed to load inventory");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    load();
  }, [load]);

  async function saveInventory() {
    if (!editing) return;
    setSaving(true);
    try {
      await api(`/admin/products/${editing.id}/inventory`, {
        method: "PATCH",
        body: {
          quantity: Number(quantity),
          availability,
          isStock: availability === "in_stock",
        },
      });
      toast.success("Inventory updated");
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
        title="Inventory"
        description="Adjust product stock levels"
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
              empty={<EmptyState title="No products found" />}
              columns={[
                { key: "title", label: "Product", render: (r) => r.title || "—" },
                {
                  key: "price",
                  label: "Price",
                  render: (r) => formatMoney(r.price ?? 0),
                },
                {
                  key: "quantity",
                  label: "Stock",
                  render: (r) => r.quantity ?? 0,
                },
                {
                  key: "availability",
                  label: "Availability",
                  render: (r) => r.availability || "—",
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
                        setQuantity(r.quantity ?? 0);
                        setAvailability(r.availability || "in_stock");
                      }}
                    >
                      Update Stock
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
        title={`Update stock — ${editing?.title || ""}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button loading={saving} onClick={saveInventory}>
              Save
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Input
            label="Quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min={0}
          />
          <Select
            label="Availability"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            options={[
              { value: "in_stock", label: "In Stock" },
              { value: "out_of_stock", label: "Out of Stock" },
              { value: "upcoming", label: "Upcoming" },
              { value: "pre_order", label: "Pre Order" },
            ]}
          />
        </div>
      </Modal>
    </div>
  );
}

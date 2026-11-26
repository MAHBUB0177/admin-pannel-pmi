"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { normalizeList } from "@/lib/list";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import { formatMoney } from "@/lib/format";

export default function TrendingProductPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [trending, all] = await Promise.all([
          api("/admin/trending-products"),
          api("/admin/products?per_page=100&limit=100"),
        ]);
        const list = normalizeList(all);
        setProducts(list.items);
        const ids = Array.isArray(trending)
          ? trending.map((p) => p.id || p.productId)
          : trending?.productIds ||
            trending?.ids ||
            (trending?.products || []).map((p) => p.id);
        setSelected((ids || []).map(Number));
      } catch (err) {
        toast.error(err.message || "Failed to load trending products");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function toggle(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  async function save() {
    setSaving(true);
    try {
      await api("/admin/trending-products", {
        method: "PUT",
        body: { productIds: selected },
      });
      toast.success("Trending products updated");
    } catch (err) {
      toast.error(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Trending Products"
        description="Choose products featured as trending"
        actions={
          <Button size="sm" loading={saving} onClick={save}>
            Save Selection ({selected.length})
          </Button>
        }
      />
      <Card>
        {loading ? (
          <Spinner />
        ) : !products.length ? (
          <EmptyState title="No products available" />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => {
              const checked = selected.includes(Number(p.id));
              return (
                <label
                  key={p.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                    checked
                      ? "border-[var(--accent)] bg-red-50/40"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={checked}
                    onChange={() => toggle(Number(p.id))}
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {p.title || p.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatMoney(p.price ?? 0)} · Stock {p.quantity ?? 0}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

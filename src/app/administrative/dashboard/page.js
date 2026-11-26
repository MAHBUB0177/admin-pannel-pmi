"use client";

import { useEffect, useState } from "react";
import {
  ShoppingCart,
  Users,
  Package,
  Wallet,
  Clock3,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { formatMoney, formatDate } from "@/lib/format";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Badge, { statusTone } from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import Table from "@/components/ui/Table";
import EmptyState from "@/components/ui/EmptyState";
import KpiCard from "@/components/dashboard/KpiCard";
import OrdersChart from "@/components/dashboard/OrdersChart";
import DonutChart from "@/components/dashboard/DonutChart";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  async function load(range = {}) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (range.from || from) params.set("from", range.from || from);
      if (range.to || to) params.set("to", range.to || to);
      const qs = params.toString();
      const res = await api(`/admin/dashboard${qs ? `?${qs}` : ""}`);
      setData(res || {});
    } catch (err) {
      toast.error(err.message || "Failed to load dashboard");
      setData({});
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const kpis = data?.kpis || {};
  const chartOrders = (data?.ordersOverview || []).map((row) => ({
    label: row.date,
    value: row.count,
    sales: row.sales,
  }));
  const topProducts = data?.topSellingProducts || [];
  const salesByCategory = data?.salesByCategory || [];
  const recentOrders = data?.recentOrders || [];
  const vendorRequests = data?.vendorRequests || [];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of sales, orders, and platform activity"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Input
              type="date"
              label="From"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-[150px]"
            />
            <Input
              type="date"
              label="To"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-[150px]"
            />
            <Button size="sm" onClick={() => load({ from, to })}>
              Apply
            </Button>
          </div>
        }
      />

      {loading ? (
        <Spinner />
      ) : (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
            <KpiCard
              title="Total Products"
              value={kpis.totalProducts ?? 0}
              icon={Package}
              tone="amber"
            />
            <KpiCard
              title="Total Orders"
              value={kpis.totalOrders ?? 0}
              icon={ShoppingCart}
              tone="blue"
            />
            <KpiCard
              title="Total Sales"
              value={formatMoney(kpis.totalSales ?? 0)}
              icon={Wallet}
              tone="red"
            />
            <KpiCard
              title="Pending Orders"
              value={kpis.pendingOrders ?? 0}
              icon={Clock3}
              tone="amber"
            />
            <KpiCard
              title="Cancelled Orders"
              value={kpis.cancelledOrders ?? 0}
              icon={XCircle}
              tone="default"
            />
            <KpiCard
              title="Customers"
              value={kpis.totalCustomers ?? 0}
              icon={Users}
              tone="green"
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <OrdersChart data={chartOrders} />
            </div>
            <div className="lg:col-span-2">
              <DonutChart data={topProducts} title="Top Selling Products" />
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <Card padding={false}>
              <div className="border-b border-slate-100 px-5 py-4">
                <h3 className="text-sm font-semibold text-slate-900">
                  Recent Orders
                </h3>
              </div>
              <Table
                rows={recentOrders}
                empty={<EmptyState title="No recent orders" />}
                columns={[
                  {
                    key: "id",
                    label: "Order",
                    render: (r) => r.orderNo || r.id,
                  },
                  {
                    key: "customer",
                    label: "Customer",
                    render: (r) => r.user?.name || "—",
                  },
                  {
                    key: "total",
                    label: "Total",
                    render: (r) => formatMoney(r.grandTotalPrice ?? 0),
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
                ]}
              />
            </Card>

            <div className="space-y-4">
              <Card className="h-auto">
                <DonutChart data={salesByCategory} title="Sales by Category" />
              </Card>
              <Card padding={false}>
                <div className="border-b border-slate-100 px-5 py-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Vendor Requests ({kpis.pendingVendorApprovals ?? 0})
                  </h3>
                </div>
                <Table
                  rows={vendorRequests}
                  empty={<EmptyState title="No pending vendor requests" />}
                  columns={[
                    {
                      key: "name",
                      label: "Vendor",
                      render: (r) => r.businessName || "—",
                    },
                    {
                      key: "phone",
                      label: "Phone",
                      render: (r) => r.phone || "—",
                    },
                    {
                      key: "status",
                      label: "Status",
                      render: (r) => (
                        <Badge tone={statusTone(r.status)}>{r.status}</Badge>
                      ),
                    },
                  ]}
                />
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

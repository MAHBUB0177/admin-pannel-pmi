"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { RefreshCw } from "lucide-react";
import { api } from "@/lib/api";
import { normalizeList } from "@/lib/list";
import { formatDate } from "@/lib/format";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Table from "@/components/ui/Table";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import Badge, { statusTone } from "@/components/ui/Badge";

export default function VendorRegistrationPage() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api(`/admin/vendors?page=${page}&per_page=20`);
      const list = normalizeList(data);
      setRows(list.items);
      setTotal(list.total);
      setTotalPages(list.totalPages);
    } catch (err) {
      toast.error(err.message || "Failed to load vendors");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    load();
  }, [load]);

  async function act(id, action) {
    try {
      await api(`/admin/vendors/${id}/${action}`, { method: "PATCH" });
      toast.success(`Vendor ${action}d`);
      await load();
    } catch (err) {
      toast.error(err.message || "Action failed");
    }
  }

  return (
    <div>
      <PageHeader
        title="Vendor Registration"
        description="Review and approve vendor applications"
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
              empty={<EmptyState title="No vendor registrations" />}
              columns={[
                {
                  key: "name",
                  label: "Vendor",
                  render: (r) => r.businessName || r.name || "—",
                },
                { key: "email", label: "Email", render: (r) => r.email || "—" },
                { key: "phone", label: "Phone", render: (r) => r.phone || "—" },
                {
                  key: "status",
                  label: "Status",
                  render: (r) => (
                    <Badge tone={statusTone(r.status)}>{r.status}</Badge>
                  ),
                },
                {
                  key: "createdAt",
                  label: "Applied",
                  render: (r) => formatDate(r.createdAt),
                },
                {
                  key: "actions",
                  label: "Actions",
                  render: (r) => (
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="success"
                        disabled={r.status === "approved"}
                        onClick={() => act(r.id, "approve")}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        disabled={r.status === "rejected"}
                        onClick={() => act(r.id, "reject")}
                      >
                        Reject
                      </Button>
                    </div>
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
    </div>
  );
}

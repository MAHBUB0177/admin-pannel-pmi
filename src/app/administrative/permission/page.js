"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { RefreshCw } from "lucide-react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Table from "@/components/ui/Table";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";

export default function PermissionPage() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);

  async function load() {
    setLoading(true);
    try {
      const data = await api("/admin/permissions");
      const items = data?.items || data?.data || (Array.isArray(data) ? data : []);
      setRows(items);
    } catch (err) {
      toast.error(err.message || "Failed to load permissions");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <PageHeader
        title="Permissions"
        description="Available permission slugs for roles"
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
          <Table
            rows={rows}
            empty={<EmptyState title="No permissions found" />}
            columns={[
              { key: "id", label: "ID" },
              { key: "name", label: "Name", render: (r) => r.name || "—" },
              { key: "slug", label: "Slug", render: (r) => r.slug || "—" },
              {
                key: "group",
                label: "Group",
                render: (r) => r.group || r.module || "—",
              },
              {
                key: "description",
                label: "Description",
                render: (r) => r.description || "—",
              },
            ]}
          />
        )}
      </Card>
    </div>
  );
}

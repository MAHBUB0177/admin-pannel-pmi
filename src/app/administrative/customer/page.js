"use client";

import ResourcePage from "@/components/crud/ResourcePage";
import Badge, { statusTone } from "@/components/ui/Badge";
import { formatDate } from "@/lib/format";

export default function CustomerPage() {
  return (
    <ResourcePage
      title="Customers"
      description="View and update customer accounts"
      endpoint="/admin/customers"
      canCreate={false}
      canDelete={false}
      fields={[
        { name: "name", label: "Name", required: true },
        { name: "email", label: "Email" },
        { name: "phone", label: "Phone" },
        { name: "isVerified", label: "Verified", type: "checkbox" },
        { name: "isRestricted", label: "Age Restricted", type: "checkbox" },
      ]}
      columns={[
        { key: "name", label: "Name", render: (r) => r.name || "—" },
        { key: "email", label: "Email", render: (r) => r.email || "—" },
        { key: "phone", label: "Phone", render: (r) => r.phone || "—" },
        {
          key: "isVerified",
          label: "Verified",
          render: (r) => (
            <Badge tone={statusTone(r.isVerified ? "active" : "inactive")}>
              {r.isVerified ? "Yes" : "No"}
            </Badge>
          ),
        },
        {
          key: "createdAt",
          label: "Joined",
          render: (r) => formatDate(r.createdAt),
        },
      ]}
    />
  );
}

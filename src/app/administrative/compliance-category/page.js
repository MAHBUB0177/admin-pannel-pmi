"use client";

import ResourcePage from "@/components/crud/ResourcePage";
import Badge, { statusTone } from "@/components/ui/Badge";

export default function ComplianceCategoryPage() {
  return (
    <ResourcePage
      title="Compliance Categories"
      description="Manage compliance and legal categories"
      endpoint="/admin/compliance-categories"
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "subtitle", label: "Subtitle" },
        { name: "iconImage", label: "Icon", type: "image" },
        { name: "sortOrder", label: "Sort Order", type: "number", defaultValue: 0 },
        { name: "status", label: "Active", type: "checkbox", defaultValue: true },
      ]}
      columns={[
        { key: "title", label: "Title" },
        { key: "subtitle", label: "Subtitle", render: (r) => r.subtitle || "—" },
        {
          key: "status",
          label: "Status",
          render: (r) => (
            <Badge tone={statusTone(r.status ? "active" : "inactive")}>
              {r.status ? "Active" : "Inactive"}
            </Badge>
          ),
        },
      ]}
    />
  );
}

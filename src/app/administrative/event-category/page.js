"use client";

import ResourcePage from "@/components/crud/ResourcePage";
import Badge, { statusTone } from "@/components/ui/Badge";

export default function EventCategoryPage() {
  return (
    <ResourcePage
      title="Event Categories"
      description="Manage event categories"
      endpoint="/admin/event-categories"
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "slug", label: "Slug" },
        { name: "status", label: "Active", type: "checkbox", defaultValue: true },
      ]}
      columns={[
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        {
          key: "status",
          label: "Status",
          render: (r) => (
            <Badge tone={statusTone(r.status === true ? "active" : "inactive")}>
              {r.status ? "Active" : "Inactive"}
            </Badge>
          ),
        },
      ]}
    />
  );
}

"use client";

import ResourcePage from "@/components/crud/ResourcePage";
import Badge, { statusTone } from "@/components/ui/Badge";

export default function CategoryPage() {
  return (
    <ResourcePage
      title="Categories"
      description="Manage product categories"
      endpoint="/admin/categories"
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "slug", label: "Slug" },
        { name: "image", label: "Image", type: "image" },
        { name: "sortOrder", label: "Sort Order", type: "number", defaultValue: 0 },
        { name: "status", label: "Active", type: "checkbox", defaultValue: true },
      ]}
      columns={[
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        {
          key: "status",
          label: "Status",
          render: (r) => (
            <Badge
              tone={statusTone(
                r.status === true || r.status === "active" ? "active" : "inactive",
              )}
            >
              {typeof r.status === "boolean"
                ? r.status
                  ? "Active"
                  : "Inactive"
                : r.status}
            </Badge>
          ),
        },
      ]}
    />
  );
}

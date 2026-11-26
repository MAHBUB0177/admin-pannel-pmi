"use client";

import ResourcePage from "@/components/crud/ResourcePage";
import Badge, { statusTone } from "@/components/ui/Badge";
import { formatMoney } from "@/lib/format";

export default function ProductPage() {
  return (
    <ResourcePage
      title="Products"
      description="Manage catalog products"
      endpoint="/admin/products"
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "slug", label: "Slug" },
        { name: "categoryId", label: "Category ID", type: "number", required: true },
        { name: "sub", label: "Subtitle" },
        { name: "price", label: "Price", type: "number", required: true },
        { name: "oldPrice", label: "Old Price", type: "number" },
        { name: "quantity", label: "Quantity", type: "number", defaultValue: 0 },
        {
          name: "availability",
          label: "Availability",
          type: "select",
          defaultValue: "in_stock",
          options: [
            { value: "in_stock", label: "In Stock" },
            { value: "out_of_stock", label: "Out of Stock" },
            { value: "upcoming", label: "Upcoming" },
            { value: "pre_order", label: "Pre Order" },
          ],
        },
        { name: "thumbnailWeb", label: "Thumbnail", type: "image" },
        { name: "bannerWeb", label: "Banner", type: "image" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "isRestricted", label: "Age Restricted", type: "checkbox" },
        { name: "isStock", label: "In Stock Flag", type: "checkbox", defaultValue: true },
        { name: "status", label: "Active", type: "checkbox", defaultValue: true },
      ]}
      columns={[
        { key: "title", label: "Title" },
        {
          key: "category",
          label: "Category",
          render: (r) => r.category?.title || r.categoryId || "—",
        },
        {
          key: "price",
          label: "Price",
          render: (r) => formatMoney(r.price ?? 0),
        },
        { key: "quantity", label: "Qty" },
        {
          key: "status",
          label: "Status",
          render: (r) => (
            <Badge
              tone={statusTone(
                r.status === true || r.status === "active" ? "active" : String(r.status),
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

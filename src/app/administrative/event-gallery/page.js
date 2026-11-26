"use client";

import ResourcePage from "@/components/crud/ResourcePage";

export default function EventGalleryPage() {
  return (
    <ResourcePage
      title="Event Gallery"
      description="Manage gallery images by event category"
      endpoint="/admin/galleries"
      fields={[
        {
          name: "eventCategoryId",
          label: "Event Category ID",
          type: "number",
          required: true,
        },
        { name: "image", label: "Image", type: "image", required: true },
        { name: "sortOrder", label: "Sort Order", type: "number", defaultValue: 0 },
      ]}
      columns={[
        { key: "id", label: "ID" },
        {
          key: "eventCategoryId",
          label: "Category",
          render: (r) =>
            r.eventCategory?.title || r.eventCategoryId || "—",
        },
        {
          key: "image",
          label: "Image",
          render: (r) => (
            <span className="max-w-[220px] truncate block text-xs text-slate-500">
              {r.image}
            </span>
          ),
        },
        { key: "sortOrder", label: "Order" },
      ]}
    />
  );
}

"use client";

import ResourcePage from "@/components/crud/ResourcePage";
import Badge, { statusTone } from "@/components/ui/Badge";

export default function StorePage() {
  return (
    <ResourcePage
      title="Stores"
      description="Manage physical store locations"
      endpoint="/admin/stores"
      fields={[
        { name: "name", label: "Store Name", required: true },
        { name: "address", label: "Address", type: "textarea", required: true },
        { name: "description", label: "Description", type: "textarea" },
        { name: "latitude", label: "Latitude", type: "number", required: true },
        { name: "longitude", label: "Longitude", type: "number", required: true },
        { name: "status", label: "Active", type: "checkbox", defaultValue: true },
      ]}
      columns={[
        { key: "name", label: "Name" },
        { key: "address", label: "Address", render: (r) => r.address || "—" },
        {
          key: "coords",
          label: "Coords",
          render: (r) => `${r.latitude}, ${r.longitude}`,
        },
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

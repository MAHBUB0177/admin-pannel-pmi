"use client";

import ResourcePage from "@/components/crud/ResourcePage";

export default function RolePage() {
  return (
    <ResourcePage
      title="Roles"
      description="Manage access roles"
      endpoint="/admin/roles"
      fields={[
        { name: "name", label: "Name", required: true },
        { name: "slug", label: "Slug" },
        { name: "description", label: "Description", type: "textarea" },
        {
          name: "permissionIds",
          label: "Permission IDs (comma-separated)",
          placeholder: "1,2,3",
        },
        { name: "status", label: "Active", type: "checkbox", defaultValue: true },
      ]}
      columns={[
        { key: "name", label: "Name" },
        { key: "slug", label: "Slug" },
        {
          key: "permissions",
          label: "Permissions",
          render: (r) =>
            Array.isArray(r.permissions)
              ? r.permissions.length
              : Array.isArray(r.permissionIds)
                ? r.permissionIds.length
                : "—",
        },
      ]}
      transformForm={(row, form) => ({
        ...form,
        permissionIds: Array.isArray(row.permissionIds)
          ? row.permissionIds.join(",")
          : Array.isArray(row.permissions)
            ? row.permissions.map((p) => p.id).join(",")
            : form.permissionIds || "",
      })}
      transformPayload={(form) => {
        const permissionIds = String(form.permissionIds || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .map(Number)
          .filter((n) => !Number.isNaN(n));
        return {
          name: form.name,
          slug: form.slug,
          description: form.description,
          status: form.status,
          permissionIds,
        };
      }}
    />
  );
}

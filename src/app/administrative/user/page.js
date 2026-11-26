"use client";

import ResourcePage from "@/components/crud/ResourcePage";
import Badge, { statusTone } from "@/components/ui/Badge";

export default function UserPage() {
  return (
    <ResourcePage
      title="Admin Users"
      description="Manage administrative users"
      endpoint="/admin/users"
      fields={[
        { name: "name", label: "Name", required: true },
        { name: "email", label: "Email", required: true },
        { name: "phone", label: "Phone" },
        { name: "password", label: "Password", type: "password" },
        {
          name: "roleIdsText",
          label: "Role IDs (comma separated)",
          placeholder: "1",
        },
        { name: "status", label: "Active", type: "checkbox", defaultValue: true },
      ]}
      columns={[
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone", render: (r) => r.phone || "—" },
        {
          key: "roles",
          label: "Roles",
          render: (r) =>
            Array.isArray(r.roles)
              ? r.roles.map((x) => x.name || x.slug || x).join(", ") || "—"
              : "—",
        },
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
      transformForm={(row, next) => ({
        ...next,
        roleIdsText: Array.isArray(row.roles)
          ? row.roles.map((r) => r.id).join(",")
          : "",
        password: "",
      })}
      transformPayload={(form, editing) => {
        const payload = {
          name: form.name,
          email: form.email,
          phone: form.phone || null,
          status: form.status,
          roleIds: String(form.roleIdsText || "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
            .map(Number)
            .filter(Boolean),
        };
        if (form.password) payload.password = form.password;
        else if (!editing) payload.password = form.password;
        return payload;
      }}
    />
  );
}

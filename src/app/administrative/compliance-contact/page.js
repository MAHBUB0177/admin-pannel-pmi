"use client";

import ResourcePage from "@/components/crud/ResourcePage";

export default function ComplianceContactPage() {
  return (
    <ResourcePage
      title="Compliance Contacts"
      description="Manage compliance contact details"
      endpoint="/admin/compliance-contacts"
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "subtitle", label: "Subtitle" },
        { name: "email", label: "Email", required: true },
        { name: "phone", label: "Phone", required: true },
      ]}
      columns={[
        { key: "title", label: "Title" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
      ]}
    />
  );
}

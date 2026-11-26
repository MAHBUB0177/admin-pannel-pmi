"use client";

import ResourcePage from "@/components/crud/ResourcePage";

export default function CompliancesPage() {
  return (
    <ResourcePage
      title="Compliances"
      description="Manage compliance documents"
      endpoint="/admin/compliances"
      fields={[
        {
          name: "complianceCategoryId",
          label: "Compliance Category ID",
          type: "number",
          required: true,
        },
        { name: "title", label: "Title", required: true },
        { name: "subtitle", label: "Subtitle" },
        { name: "acknowledgment", label: "Acknowledgment" },
        { name: "descriptionTitle", label: "Description Title" },
        {
          name: "description",
          label: "Description",
          type: "textarea",
          required: true,
        },
      ]}
      columns={[
        { key: "title", label: "Title" },
        {
          key: "complianceCategoryId",
          label: "Category",
          render: (r) => r.category?.title || r.complianceCategoryId,
        },
      ]}
    />
  );
}

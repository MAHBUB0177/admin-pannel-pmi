"use client";

import ResourcePage from "@/components/crud/ResourcePage";

export default function TermsPage() {
  return (
    <ResourcePage
      title="Terms"
      description="Manage terms and conditions entries"
      endpoint="/admin/terms"
      fields={[
        {
          name: "termCategoryId",
          label: "Term Category ID",
          type: "number",
          required: true,
        },
        { name: "title", label: "Title", required: true },
        { name: "acknowledgment", label: "Acknowledgment" },
        { name: "description", label: "Description", type: "textarea", required: true },
      ]}
      columns={[
        { key: "title", label: "Title" },
        {
          key: "termCategoryId",
          label: "Category",
          render: (r) => r.category?.title || r.termCategoryId,
        },
      ]}
    />
  );
}

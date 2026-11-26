"use client";

import PageContentEditor from "@/components/settings/PageContentEditor";

export default function ProductPageSettingsPage() {
  return (
    <PageContentEditor
      contentKey="product-page"
      title="Product Page"
      description="Product listing and detail page content"
      fields={[
        { name: "bannerTitle", label: "Banner Title" },
        { name: "bannerSubtitle", label: "Banner Subtitle", type: "textarea" },
        { name: "bannerImage", label: "Banner Image", type: "image" },
        { name: "emptyMessage", label: "Empty State Message" },
        { name: "shippingNote", label: "Shipping Note", type: "textarea" },
        { name: "returnPolicy", label: "Return Policy Snippet", type: "textarea" },
      ]}
    />
  );
}

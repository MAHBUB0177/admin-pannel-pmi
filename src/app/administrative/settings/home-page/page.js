"use client";

import PageContentEditor from "@/components/settings/PageContentEditor";

export default function HomePageSettingsPage() {
  return (
    <PageContentEditor
      contentKey="home"
      title="Home Page"
      description="Configure homepage hero and featured sections"
      fields={[
        { name: "heroTitle", label: "Hero Title" },
        { name: "heroSubtitle", label: "Hero Subtitle", type: "textarea" },
        { name: "heroImage", label: "Hero Image", type: "image" },
        { name: "heroCtaLabel", label: "CTA Label" },
        { name: "heroCtaLink", label: "CTA Link" },
        { name: "featuredTitle", label: "Featured Section Title" },
        { name: "featuredDescription", label: "Featured Description", type: "textarea" },
      ]}
    />
  );
}

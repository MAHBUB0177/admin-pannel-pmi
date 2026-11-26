"use client";

import PageContentEditor from "@/components/settings/PageContentEditor";

export default function WebsiteSettingsPage() {
  return (
    <PageContentEditor
      contentKey="website-settings"
      title="Website Settings"
      description="Global site branding and contact details"
      fields={[
        { name: "siteName", label: "Site Name" },
        { name: "tagline", label: "Tagline" },
        { name: "logo", label: "Logo", type: "image" },
        { name: "favicon", label: "Favicon", type: "image" },
        { name: "email", label: "Support Email" },
        { name: "phone", label: "Support Phone" },
        { name: "address", label: "Address", type: "textarea" },
        { name: "facebook", label: "Facebook URL" },
        { name: "instagram", label: "Instagram URL" },
        { name: "youtube", label: "YouTube URL" },
      ]}
    />
  );
}

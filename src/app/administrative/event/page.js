"use client";

import ResourcePage from "@/components/crud/ResourcePage";
import { formatDate } from "@/lib/format";
import Badge, { statusTone } from "@/components/ui/Badge";

export default function EventPage() {
  return (
    <ResourcePage
      title="Events"
      description="Manage events and ticketed experiences"
      endpoint="/admin/events"
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "slug", label: "Slug" },
        {
          name: "eventCategoryId",
          label: "Event Category ID",
          type: "number",
          required: true,
        },
        { name: "date", label: "Date", type: "date", required: true },
        { name: "startTime", label: "Start Time", required: true, placeholder: "18:00" },
        { name: "endTime", label: "End Time", required: true, placeholder: "22:00" },
        { name: "location", label: "Location", required: true },
        { name: "bannerWeb", label: "Banner", type: "image" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "isUpcoming", label: "Upcoming", type: "checkbox", defaultValue: true },
        { name: "status", label: "Active", type: "checkbox", defaultValue: true },
      ]}
      columns={[
        { key: "title", label: "Title" },
        { key: "location", label: "Location" },
        {
          key: "date",
          label: "Date",
          render: (r) => formatDate(r.date),
        },
        {
          key: "time",
          label: "Time",
          render: (r) => `${r.startTime || "—"} – ${r.endTime || "—"}`,
        },
        {
          key: "status",
          label: "Status",
          render: (r) => (
            <Badge tone={statusTone(r.status === true ? "active" : String(r.status))}>
              {typeof r.status === "boolean"
                ? r.status
                  ? "Active"
                  : "Inactive"
                : String(r.status)}
            </Badge>
          ),
        },
      ]}
    />
  );
}

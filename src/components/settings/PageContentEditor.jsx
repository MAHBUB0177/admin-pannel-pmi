"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import ImageUpload from "@/components/ui/ImageUpload";
import Spinner from "@/components/ui/Spinner";

export default function PageContentEditor({
  contentKey,
  title,
  description,
  fields = [],
}) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pageTitle, setPageTitle] = useState("");
  const [pageSubtitle, setPageSubtitle] = useState("");
  const [form, setForm] = useState({});

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await api(`/admin/page-contents/${contentKey}`);
        setPageTitle(data?.title || "");
        setPageSubtitle(data?.subtitle || "");
        const content = data?.data || {};
        const next = {};
        fields.forEach((f) => {
          next[f.name] = content[f.name] ?? f.defaultValue ?? "";
        });
        setForm(next);
      } catch {
        setPageTitle("");
        setPageSubtitle("");
        const next = {};
        fields.forEach((f) => {
          next[f.name] = f.defaultValue ?? "";
        });
        setForm(next);
      } finally {
        setLoading(false);
      }
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentKey]);

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api(`/admin/page-contents/${contentKey}`, {
        method: "PUT",
        body: {
          title: pageTitle || title,
          subtitle: pageSubtitle || null,
          data: form,
        },
      });
      toast.success("Settings saved");
    } catch (err) {
      toast.error(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <PageHeader title={title} description={description} />
      <Card>
        {loading ? (
          <Spinner />
        ) : (
          <form onSubmit={save} className="grid max-w-3xl gap-4 sm:grid-cols-2">
            <Input
              label="Page Title"
              value={pageTitle}
              onChange={(e) => setPageTitle(e.target.value)}
            />
            <Input
              label="Page Subtitle"
              value={pageSubtitle}
              onChange={(e) => setPageSubtitle(e.target.value)}
            />
            {fields.map((f) => {
              if (f.type === "textarea") {
                return (
                  <label
                    key={f.name}
                    className="flex flex-col gap-1.5 text-sm sm:col-span-2"
                  >
                    <span className="font-medium text-slate-700">{f.label}</span>
                    <textarea
                      rows={4}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15"
                      value={form[f.name] ?? ""}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, [f.name]: e.target.value }))
                      }
                    />
                  </label>
                );
              }
              if (f.type === "image") {
                return (
                  <ImageUpload
                    key={f.name}
                    label={f.label}
                    value={form[f.name] || ""}
                    onChange={(url) =>
                      setForm((s) => ({ ...s, [f.name]: url }))
                    }
                  />
                );
              }
              return (
                <Input
                  key={f.name}
                  label={f.label}
                  value={form[f.name] ?? ""}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, [f.name]: e.target.value }))
                  }
                />
              );
            })}
            <div className="sm:col-span-2">
              <Button type="submit" loading={saving}>
                Save Changes
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}

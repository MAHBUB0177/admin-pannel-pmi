"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { uploadImage } from "@/lib/api";
import clsx from "clsx";

export default function ImageUpload({
  label = "Image",
  value = "",
  onChange,
  required = false,
  className,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be 5MB or smaller");
      return;
    }

    setUploading(true);
    try {
      const data = await uploadImage(file);
      const url = data?.url || data?.path || "";
      if (!url) throw new Error("Upload succeeded but no URL returned");
      onChange?.(url);
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err.message || "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className={clsx("flex flex-col gap-1.5 text-sm sm:col-span-2", className)}>
      {label ? (
        <span className="font-medium text-slate-700">
          {label}
          {required ? <span className="text-red-500"> *</span> : null}
        </span>
      ) : null}

      <div className="flex flex-wrap items-start gap-3">
        <div className="relative h-24 w-24 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-300">
              <ImagePlus size={22} />
            </div>
          )}
          {value ? (
            <button
              type="button"
              className="absolute right-1 top-1 rounded-full bg-black/60 p-0.5 text-white hover:bg-black/80"
              onClick={() => onChange?.("")}
              aria-label="Remove image"
            >
              <X size={12} />
            </button>
          ) : null}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <ImagePlus size={16} />
            )}
            {uploading ? "Uploading…" : value ? "Replace image" : "Upload image"}
          </button>
          <p className="text-xs text-slate-400">
            JPG, PNG, WEBP or GIF · max 5MB
          </p>
          {value ? (
            <p className="truncate text-[11px] text-slate-400" title={value}>
              {value}
            </p>
          ) : null}
        </div>
      </div>

      {/* Keep required validation for native form checks via hidden input */}
      {required ? (
        <input
          tabIndex={-1}
          className="sr-only"
          value={value || ""}
          required
          onChange={() => {}}
        />
      ) : null}
    </div>
  );
}

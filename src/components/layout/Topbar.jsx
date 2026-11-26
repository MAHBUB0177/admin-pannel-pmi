"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { findNavItem } from "@/lib/nav";
import { fetchMe } from "@/lib/auth";
import { useAdminShell } from "@/components/layout/AdminShell";

export default function Topbar() {
  const pathname = usePathname();
  const item = findNavItem(pathname);
  const [admin, setAdmin] = useState(null);
  const { collapsed, toggleCollapsed, setMobileOpen } = useAdminShell();

  useEffect(() => {
    let alive = true;
    fetchMe()
      .then((data) => {
        if (alive) setAdmin(data?.admin || data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const name = admin?.name || admin?.email || "Admin";
  const initials = String(name)
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-white/10 bg-[#0b0b0b] px-4 text-white sm:px-5">
      <div className="flex items-center gap-3">
        {/* Mobile drawer toggle */}
        <button
          type="button"
          className="rounded-lg p-2 text-white/80 hover:bg-white/10 lg:hidden"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={20} />
        </button>

        {/* Desktop collapse toggle */}
        <button
          type="button"
          className="hidden rounded-lg p-2 text-white/80 hover:bg-white/10 lg:inline-flex"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={toggleCollapsed}
        >
          {collapsed ? (
            <PanelLeftOpen size={20} />
          ) : (
            <PanelLeftClose size={20} />
          )}
        </button>

        <div>
          <p className="text-sm font-semibold text-white">
            {item?.label || "Administrative Portal"}
          </p>
          <p className="text-[11px] text-white/50">E-Commerce Admin</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white"
          aria-label="Notifications"
        >
          <Bell size={18} />
        </button>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-[11px] font-semibold text-white">
            {initials}
          </div>
          <span className="hidden max-w-[120px] truncate pr-1 text-xs font-medium text-white/90 sm:block">
            {name}
          </span>
        </div>
      </div>
    </header>
  );
}

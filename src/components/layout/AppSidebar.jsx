"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { NAV_GROUPS, findNavGroup } from "@/lib/nav";
import { logout } from "@/lib/auth";
import { toast } from "sonner";
import { useAdminShell } from "@/components/layout/AdminShell";

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { collapsed, toggleCollapsed, mobileOpen, setMobileOpen } =
    useAdminShell();
  const activeGroup = findNavGroup(pathname);

  const initialOpen = useMemo(() => {
    const map = {};
    NAV_GROUPS.forEach((g) => {
      if (g.label) map[g.id] = activeGroup?.id === g.id;
    });
    return map;
  }, [activeGroup?.id]);

  const [openGroups, setOpenGroups] = useState(initialOpen);

  useEffect(() => {
    if (!activeGroup?.label) return;
    setOpenGroups((prev) => ({ ...prev, [activeGroup.id]: true }));
  }, [activeGroup?.id, activeGroup?.label]);

  async function handleLogout() {
    await logout();
    toast.success("Signed out");
    router.replace("/login");
  }

  function toggleGroup(id) {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function closeMobile() {
    setMobileOpen(false);
  }

  const showLabels = !collapsed || mobileOpen;

  return (
    <aside
      className={clsx(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-[#0b0b0b] text-white transition-all duration-300 ease-in-out",
        // Desktop width
        collapsed ? "lg:w-[72px]" : "lg:w-[260px]",
        // Mobile drawer
        "w-[260px]",
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      )}
    >
      {/* Brand */}
      <div
        className={clsx(
          "flex h-16 items-center border-b border-white/10 px-4",
          showLabels ? "gap-3" : "justify-center",
        )}
      >
        <Link
          href="/administrative/dashboard"
          onClick={closeMobile}
          className="flex items-center gap-3"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-sm font-bold tracking-tight shadow-lg shadow-red-900/40">
            CD
          </span>
          {showLabels ? (
            <span className="leading-tight">
              <span className="block text-[15px] font-semibold tracking-wide">
                E-Commerce
              </span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-white/50">
                Admin
              </span>
            </span>
          ) : null}
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-3">
        {NAV_GROUPS.map((group) => {
          const GroupIcon = group.icon;
          const isSingle =
            !group.label || (group.items.length === 1 && group.items[0].href);

          // Top-level Dashboard-style item
          if (isSingle && group.items[0]?.href) {
            const item = group.items[0];
            const Icon = item.icon || GroupIcon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={group.id}
                href={item.href}
                title={item.label}
                onClick={closeMobile}
                className={clsx(
                  "flex items-center rounded-lg px-3 py-2.5 text-sm transition",
                  showLabels ? "gap-3" : "justify-center",
                  active
                    ? "border border-[var(--accent)]/70 bg-gradient-to-r from-[var(--accent)]/25 to-transparent text-white"
                    : "border border-transparent text-white/75 hover:bg-white/5 hover:text-white",
                )}
              >
                <Icon size={18} strokeWidth={1.75} className="shrink-0" />
                {showLabels ? (
                  <span className="truncate font-medium">{item.label}</span>
                ) : null}
              </Link>
            );
          }

          const groupActive = activeGroup?.id === group.id;
          const expanded = Boolean(openGroups[group.id]);

          return (
            <div key={group.id} className="space-y-0.5">
              <button
                type="button"
                title={group.label}
                onClick={() => {
                  if (collapsed && !mobileOpen) {
                    toggleCollapsed();
                    setOpenGroups((prev) => ({ ...prev, [group.id]: true }));
                    return;
                  }
                  toggleGroup(group.id);
                }}
                className={clsx(
                  "flex w-full items-center rounded-lg px-3 py-2.5 text-sm transition",
                  showLabels ? "gap-3" : "justify-center",
                  groupActive
                    ? "bg-white/5 text-white"
                    : "text-white/75 hover:bg-white/5 hover:text-white",
                )}
              >
                {GroupIcon ? (
                  <GroupIcon
                    size={18}
                    strokeWidth={1.75}
                    className="shrink-0"
                  />
                ) : null}
                {showLabels ? (
                  <>
                    <span className="flex-1 truncate text-left font-medium">
                      {group.label}
                    </span>
                    <ChevronDown
                      size={16}
                      className={clsx(
                        "shrink-0 text-white/50 transition-transform",
                        expanded ? "rotate-0" : "-rotate-90",
                      )}
                    />
                  </>
                ) : null}
              </button>

              {showLabels && expanded ? (
                <div className="ml-3 space-y-0.5 border-l border-white/10 pl-2">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active =
                      item.href &&
                      (pathname === item.href ||
                        pathname.startsWith(`${item.href}/`));

                    if (item.action === "logout") {
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
                        >
                          <Icon size={16} strokeWidth={1.75} />
                          <span>{item.label}</span>
                        </button>
                      );
                    }

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMobile}
                        className={clsx(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
                          active
                            ? "border border-[var(--accent)]/70 bg-gradient-to-r from-[var(--accent)]/25 to-transparent text-white"
                            : "border border-transparent text-white/65 hover:bg-white/5 hover:text-white",
                        )}
                      >
                        <Icon
                          size={16}
                          strokeWidth={1.75}
                          className="shrink-0"
                        />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

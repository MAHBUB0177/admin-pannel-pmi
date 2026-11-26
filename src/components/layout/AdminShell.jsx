"use client";

import { createContext, useContext, useEffect, useState } from "react";
import AppSidebar from "@/components/layout/AppSidebar";
import Topbar from "@/components/layout/Topbar";
import clsx from "clsx";

const AdminShellContext = createContext({
  collapsed: false,
  toggleCollapsed: () => {},
  mobileOpen: false,
  setMobileOpen: () => {},
});

export function useAdminShell() {
  return useContext(AdminShellContext);
}

export default function AdminShell({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("admin_sidebar_collapsed");
      if (saved != null) setCollapsed(saved === "1");
    } catch {
      // ignore
    }
  }, []);

  function toggleCollapsed() {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("admin_sidebar_collapsed", next ? "1" : "0");
      } catch {
        // ignore
      }
      return next;
    });
  }

  return (
    <AdminShellContext.Provider
      value={{ collapsed, toggleCollapsed, mobileOpen, setMobileOpen }}
    >
      <div className="min-h-screen bg-[var(--background)]">
        {/* Mobile overlay */}
        {mobileOpen ? (
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        ) : null}

        <AppSidebar />

        <div
          className={clsx(
            "flex min-h-screen flex-col transition-[padding] duration-300 ease-in-out",
            collapsed ? "lg:pl-[72px]" : "lg:pl-[260px]",
          )}
        >
          <Topbar />
          <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-5 sm:px-5">
            {children}
          </main>
          <footer className="mt-auto border-t border-white/10 bg-[#0b0b0b] px-4 py-3 text-center text-xs text-white/80">
            © {new Date().getFullYear()} E-Commerce. All rights reserved.
          </footer>
        </div>
      </div>
    </AdminShellContext.Provider>
  );
}

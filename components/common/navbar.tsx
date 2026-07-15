"use client";

import {
  LayoutDashboard,
  BarChart3,
  ClipboardCheck,
  Wallet,
  Users,
  X,
} from "lucide-react";
import { useSidebar } from "@/components/common/sidebar-context";

interface NavItem {
  label: string;
  icon: typeof LayoutDashboard;
  route: string;
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, route: "/" },
  { label: "Data & Reporting", icon: BarChart3, route: "/reports" },
  { label: "Verification Oversight", icon: ClipboardCheck, route: "/verification" },
  { label: "Stellar Ledger", icon: Wallet, route: "/ledger" },
  { label: "User Management", icon: Users, route: "/users" },
];

interface NavbarProps {
  activeRoute: string;
  role: string;
}

function SidebarContent({ activeRoute, role, onNavClick }: NavbarProps & { onNavClick?: () => void }) {
  return (
    <>
      <div className="flex items-center justify-between border-b border-outline-variant pb-md mb-md">
        <div>
          <h1 className="text-headline-sm font-bold text-primary">Tanikala Admin</h1>
          <p className="text-body-sm text-on-surface-variant">Regional Office</p>
        </div>
        {onNavClick && (
          <button
            onClick={onNavClick}
            className="lg:hidden rounded-lg p-xs text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activeRoute === item.route;
          const Icon = item.icon;
          return (
            <a
              key={item.route}
              href={item.route}
              onClick={onNavClick}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-body-md font-semibold transition-colors ${
                isActive
                  ? "bg-secondary-container text-on-secondary-container"
                  : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              }`}
            >
              <Icon size={20} />
              {item.label}
            </a>
          );
        })}
      </nav>

      <div className="mt-auto pt-md border-t border-outline-variant">
        <div className="flex items-center gap-sm pt-md">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-on-primary font-bold">
            AU
          </span>
          <div className="flex flex-col">
            <span className="text-body-md font-semibold text-on-surface">Admin User</span>
            <span className="text-body-sm text-on-surface-variant">{role}</span>
          </div>
        </div>
      </div>
    </>
  );
}

export function Navbar({ activeRoute, role }: NavbarProps) {
  const { isOpen, close } = useSidebar();

  return (
    <>
      {/* Desktop: permanently visible, no translate */}
      <div className="hidden lg:flex fixed left-0 top-0 z-30 h-full">
        <aside className="flex h-full w-[280px] flex-col border-r border-outline-variant bg-surface-container-low p-md">
          <SidebarContent activeRoute={activeRoute} role={role} />
        </aside>
      </div>

      {/* Mobile/tablet: off-canvas drawer */}
      <div className={`lg:hidden fixed inset-0 z-30 ${isOpen ? "" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={close}
        />
        <div
          className={`relative h-full transition-transform duration-200 ease-out ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <aside className="flex h-full w-[280px] flex-col border-r border-outline-variant bg-surface-container-low p-md">
            <SidebarContent activeRoute={activeRoute} role={role} onNavClick={close} />
          </aside>
        </div>
      </div>
    </>
  );
}

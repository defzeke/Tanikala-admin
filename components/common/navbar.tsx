"use client";

import {
  LayoutDashboard,
  BarChart3,
  ClipboardCheck,
  Wallet,
  Users,
} from "lucide-react";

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

export function Navbar({ activeRoute, role }: NavbarProps) {
  return (
    <aside className="fixed left-0 top-0 z-30 flex h-full w-[280px] flex-col border-r border-outline-variant bg-surface-container-low p-md">
      <div className="flex flex-col gap-0 border-b border-outline-variant pb-md mb-md">
        <h1 className="text-headline-sm font-bold text-primary">AgriAdmin</h1>
        <p className="text-body-sm text-on-surface-variant">Regional Office</p>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activeRoute === item.route;
          const Icon = item.icon;
          return (
            <a
              key={item.route}
              href={item.route}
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
    </aside>
  );
}

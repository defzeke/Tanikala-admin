"use client";

import { Search, Bell, CircleHelp, Menu } from "lucide-react";
import type { ReactNode } from "react";
import { useSidebar } from "@/components/common/sidebar-context";

interface TopbarProps {
  searchPlaceholder: string;
  rightSlot: ReactNode;
}

export function Topbar({ searchPlaceholder, rightSlot }: TopbarProps) {
  const { toggle } = useSidebar();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-2 sm:gap-md border-b border-outline-variant bg-surface px-2 sm:px-lg">
      {/* Hamburger — visible below lg */}
      <button
        onClick={toggle}
        className="lg:hidden rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer"
        aria-label="Toggle menu"
      >
        <Menu size={22} />
      </button>

      {/* Search — hidden below sm, shrinks on tablet */}
      <div className="hidden sm:flex flex-1 items-center gap-sm rounded-lg border border-outline-variant bg-surface-container-lowest px-sm py-sm max-w-md lg:max-w-none">
        <Search size={18} className="text-on-surface-variant shrink-0" />
        <input
          type="text"
          placeholder={searchPlaceholder}
          className="flex-1 bg-transparent text-body-md text-on-surface outline-none placeholder:text-on-surface-variant min-w-0"
        />
      </div>

      {/* Search icon-only fallback below sm */}
      <button className="sm:hidden rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer" aria-label="Search">
        <Search size={20} />
      </button>

      <div className="flex items-center gap-1 sm:gap-sm ml-auto">
        <button className="relative rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer" aria-label="Notifications">
          <Bell size={20} />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-error" />
        </button>
        <button className="rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer" aria-label="Help">
          <CircleHelp size={20} />
        </button>
        <div className="hidden sm:block">{rightSlot}</div>
      </div>
    </header>
  );
}

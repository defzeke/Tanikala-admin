"use client";

import { Search, Bell, CircleHelp } from "lucide-react";
import type { ReactNode } from "react";

interface TopbarProps {
  searchPlaceholder: string;
  rightSlot: ReactNode;
}

export function Topbar({ searchPlaceholder, rightSlot }: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-md border-b border-outline-variant bg-surface px-lg">
      <div className="flex flex-1 items-center gap-sm rounded-lg border border-outline-variant bg-surface-container-lowest px-sm py-sm">
        <Search size={18} className="text-on-surface-variant" />
        <input
          type="text"
          placeholder={searchPlaceholder}
          className="flex-1 bg-transparent text-body-md text-on-surface outline-none placeholder:text-on-surface-variant"
        />
      </div>

      <div className="flex items-center gap-sm">
        <button className="relative rounded-lg p-sm text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer" aria-label="Notifications">
          <Bell size={20} />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-error" />
        </button>
        <button className="rounded-lg p-sm text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer" aria-label="Help">
          <CircleHelp size={20} />
        </button>
        {rightSlot}
      </div>
    </header>
  );
}

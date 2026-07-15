"use client";

import { useState } from "react";
import { Plus, X, ChevronLeft, ChevronRight, Pencil, UserX, RefreshCw } from "lucide-react";
import { Navbar } from "@/components/common/navbar";
import { Topbar } from "@/components/common/topbar";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/ui/status-pill";
import { DataTable } from "@/components/ui/data-table";
import { AvatarBadge } from "@/components/ui/avatar-badge";
import { AddVerifierModal } from "@/features/UserManagement/components/add-verifier-modal";
import { users, tabs, type UserRecord, type TabId } from "@/features/UserManagement/lib/mock-data";

const userColumns = [
  {
    key: "name",
    header: "Name",
    render: (r: UserRecord) => (
      <div className="flex items-center gap-sm">
        <AvatarBadge name={r.name} />
        <span className={`text-body-sm font-semibold ${r.status === "inactive" ? "text-on-surface-variant" : "text-on-surface"}`}>{r.name}</span>
      </div>
    ),
  },
  { key: "role", header: "Role", render: (r: UserRecord) => <span className={`text-body-sm ${r.status === "inactive" ? "text-on-surface-variant" : "text-on-surface"}`}>{r.role}</span> },
  { key: "jurisdiction", header: "Jurisdiction", render: (r: UserRecord) => <span className={`text-body-sm ${r.status === "inactive" ? "text-on-surface-variant" : "text-on-surface"}`}>{r.jurisdiction}</span> },
  { key: "status", header: "Status", render: (r: UserRecord) => <StatusPill variant={r.status} label={r.status === "active" ? "Active" : "Inactive"} /> },
  { key: "lastLogin", header: "Last Login", render: (r: UserRecord) => <span className={`text-body-sm ${r.status === "inactive" ? "text-on-surface-variant" : "text-on-surface"}`}>{r.lastLogin}</span> },
  {
    key: "actions",
    header: "",
    render: (r: UserRecord) => (
      <div className="flex items-center gap-xs">
        <button className="rounded-lg p-xs text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer" title="Edit">
          <Pencil size={16} />
        </button>
        <button className="rounded-lg p-xs text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer" title="Reassign">
          <RefreshCw size={16} />
        </button>
        {r.status === "active" ? (
          <button className="rounded-lg p-xs text-error hover:bg-error-container/20 transition-colors cursor-pointer" title="Deactivate">
            <UserX size={16} />
          </button>
        ) : (
          <Button variant="ghost" size="sm">Reactivate</Button>
        )}
      </div>
    ),
  },
];

export default function UserManagementPage() {
  const [activeTab, setActiveTab] = useState<TabId>("scouts");
  const [modalOpen, setModalOpen] = useState(false);
  const [chips, setChips] = useState<{ region: string; status: string }>({ region: "Central Mindanao", status: "Active" });

  const removeChip = (key: "region" | "status") => {
    setChips((prev) => ({ ...prev, [key]: "" }));
  };

  return (
    <div>
      <Navbar activeRoute="/users" role="Office Lead" />
      <Topbar
        searchPlaceholder="Search users, roles, jurisdictions..."
        rightSlot={null}
      />

      <div className="flex flex-col gap-lg p-lg">
        {/* Header + Add button */}
        <div className="flex flex-wrap items-center justify-between gap-sm">
          <h1 className="text-headline-md font-bold text-on-surface">User Management</h1>
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
            <Plus size={16} /> Add New User
          </Button>
        </div>

        {/* Tab row */}
        <div className="flex gap-sm border-b border-outline-variant overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-sm px-sm text-body-md font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {tab.label}
              <span className="ml-xs text-body-sm text-on-surface-variant">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap items-center gap-2">
          {chips.region && (
            <span className="inline-flex items-center gap-xs rounded-full bg-secondary-container px-sm py-0.5 text-label-md font-semibold text-on-secondary-container">
              Region: {chips.region}
              <button onClick={() => removeChip("region")} className="cursor-pointer">
                <X size={12} />
              </button>
            </span>
          )}
          {chips.status && (
            <span className="inline-flex items-center gap-xs rounded-full bg-secondary-container px-sm py-0.5 text-label-md font-semibold text-on-secondary-container">
              Status: {chips.status}
              <button onClick={() => removeChip("status")} className="cursor-pointer">
                <X size={12} />
              </button>
            </span>
          )}
          <button className="text-body-sm font-semibold text-primary hover:underline cursor-pointer">
            More Filters
          </button>
        </div>

        {/* Data table */}
        <DataTable
          columns={userColumns}
          data={users}
          keyExtractor={(r) => r.id}
        />

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-sm">
          <span className="text-body-sm text-on-surface-variant">Showing 1-3 of 48 records</span>
          <div className="flex items-center gap-xs">
            <button className="flex size-8 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">
              <ChevronLeft size={16} />
            </button>
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-on-primary text-body-sm font-semibold">1</span>
            <button className="flex size-8 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">2</button>
            <button className="flex size-8 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">3</button>
            <span className="text-body-sm text-on-surface-variant">...</span>
            <button className="flex size-8 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">16</button>
            <button className="flex size-8 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <AddVerifierModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

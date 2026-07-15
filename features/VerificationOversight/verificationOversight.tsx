"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Download, TrendingDown, TriangleAlert, Sparkles } from "lucide-react";
import { Navbar } from "@/components/common/navbar";
import { Topbar } from "@/components/common/topbar";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/stat-card";
import { StatusPill } from "@/components/ui/status-pill";
import { DataTable } from "@/components/ui/data-table";
import {
  technicians,
  regionAids,
  inactiveAreas,
  type Technician,
} from "@/features/VerificationOversight/lib/mock-data";

const HeatmapSection = dynamic(
  () => import("@/features/VerificationOversight/components/heatmap-section").then((m) => m.HeatmapSection),
  { ssr: false }
);

const techColumns = [
  { key: "name", header: "Name", render: (r: Technician) => <span className="font-semibold text-on-surface">{r.name}</span> },
  { key: "jurisdiction", header: "Jurisdiction", render: (r: Technician) => <span className="text-body-sm text-on-surface">{r.jurisdiction}</span> },
  { key: "reportsProcessed", header: "Reports Processed", render: (r: Technician) => <span className="text-body-sm text-on-surface">{r.reportsProcessed}</span> },
  { key: "avgTime", header: "Avg Time", render: (r: Technician) => <span className="text-body-sm text-on-surface">{r.avgTime}</span> },
  { key: "status", header: "Status", render: (r: Technician) => <StatusPill variant={r.status === "active" ? "active" : "inactive"} label={r.status === "active" ? "Active" : "Inactive"} /> },
  { key: "profile", header: "", render: () => <button className="text-body-sm font-semibold text-primary hover:underline cursor-pointer">View Profile</button> },
];

export default function VerificationOversightPage() {
  const [sortBy, setSortBy] = useState("name");

  const sorted = [...technicians].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "reports") return b.reportsProcessed - a.reportsProcessed;
    if (sortBy === "time") return parseFloat(a.avgTime) - parseFloat(b.avgTime);
    return 0;
  });

  return (
    <div>
      <Navbar activeRoute="/verification" role="Regional Director" />
      <Topbar
        searchPlaceholder="Search verifications, technicians..."
        rightSlot={null}
      />

      <div className="flex flex-col gap-lg p-lg">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-headline-md font-bold text-on-surface">Verification Oversight</h1>
          <div className="flex items-center gap-sm">
            <Button variant="outline" size="sm">Filter View</Button>
            <Button variant="outline" size="sm"><Download size={16} /> Export All Reports</Button>
          </div>
        </div>

        {/* 3-stat row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
          <StatCard
            icon={<TrendingDown size={20} />}
            label="Avg Response Time"
            value="4.2 hrs"
            trend="-12%"
            trendUp={false}
          />
          <StatCard
            icon={<Sparkles size={20} />}
            label="Total Reports Reviewed"
            value="850"
            trend="+45 today"
            trendUp
          />
          <StatCard
            icon={<TriangleAlert size={20} />}
            label="Approval Rate"
            value="92%"
            trend="Optimal performance"
            trendUp
          />
        </div>

        {/* Two-column bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-md">
          {/* Left column */}
          <div className="lg:col-span-4 flex flex-col gap-md">
            {/* Inactive Areas Alert */}
            <div className="rounded-xl border border-error-container bg-error-container/10 p-md">
              <div className="mb-sm flex items-center gap-sm">
                <TriangleAlert size={18} className="text-error" />
                <span className="text-body-md font-bold text-error">Inactive Areas Alert</span>
              </div>
              <div className="flex flex-col gap-sm">
                {inactiveAreas.map((area) => (
                  <div key={area.region} className="rounded-lg bg-surface-container-lowest p-sm">
                    <p className="text-body-sm font-semibold text-on-surface">{area.region}</p>
                    <p className="text-body-sm text-on-surface-variant">{area.description}</p>
                    <Button variant="outline" size="sm" className="mt-xs">
                      Dispatch Support
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Region Aid Summary */}
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-md">
              <span className="text-body-md font-bold text-on-surface">Region Aid Summary</span>
              <div className="mt-sm flex flex-col gap-sm">
                {regionAids.map((aid) => (
                  <div key={aid.region} className="flex items-center justify-between rounded-lg bg-surface-container-low px-sm py-xs">
                    <div>
                      <p className="text-body-sm font-semibold text-on-surface">{aid.region}</p>
                      <p className="text-body-sm text-on-surface-variant">{aid.aidType}</p>
                    </div>
                    <StatusPill
                      variant={aid.status === "delivered" ? "verified" : aid.status === "in-transit" ? "pending" : "inactive"}
                      label={aid.status === "delivered" ? "Delivered" : aid.status === "in-transit" ? "In Transit" : "Pending"}
                    />
                  </div>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="mt-sm w-full">
                <Download size={14} /> Download Full Report
              </Button>
            </div>
          </div>

          {/* Right column - Technician table */}
          <div className="lg:col-span-8 rounded-xl border border-outline-variant bg-surface-container-lowest p-md">
            <div className="mb-sm flex flex-wrap items-center justify-between gap-sm">
              <span className="text-body-md font-bold text-on-surface">BAT Technician Performance</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-outline-variant bg-surface-container-lowest px-sm py-xs text-body-sm text-on-surface cursor-pointer"
              >
                <option value="name">Sort by Name</option>
                <option value="reports">Sort by Reports</option>
                <option value="time">Sort by Avg Time</option>
              </select>
            </div>
            <DataTable columns={techColumns} data={sorted} keyExtractor={(r) => r.id} />
            <div className="mt-sm flex items-center justify-between">
              <span className="text-body-sm text-on-surface-variant">Showing 1-4 of 4 records</span>
            </div>
          </div>
        </div>

        <HeatmapSection />
      </div>
    </div>
  );
}

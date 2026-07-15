"use client";

import { ChevronDown, Download, Printer, Plus } from "lucide-react";
import { Navbar } from "@/components/common/navbar";
import { Topbar } from "@/components/common/topbar";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/ui/status-pill";
import { DataTable } from "@/components/ui/data-table";
import { OutbreakFrequencyChart } from "@/features/DataAndReporting/components/outbreak-frequency-chart";
import { PestDistributionChart } from "@/features/DataAndReporting/components/pest-distribution-chart";
import { reports, type ReportRecord } from "@/features/DataAndReporting/lib/mock-data";

const columns = [
  { key: "id", header: "ID", render: (r: ReportRecord) => <span className="font-mono text-body-sm font-semibold text-primary">{r.id}</span> },
  { key: "date", header: "Date", render: (r: ReportRecord) => <span className="text-body-sm text-on-surface">{r.date}</span> },
  {
    key: "pestType",
    header: "Pest Type",
    render: (r: ReportRecord) => (
      <div className="flex items-center gap-xs">
        <span className={`size-2.5 rounded-full ${r.pestType === "Locust" ? "bg-error" : r.pestType === "Armyworm" ? "bg-amber-400" : r.pestType === "Fall Armyworm" ? "bg-secondary" : "bg-primary"}`} />
        <span className="text-body-sm text-on-surface">{r.pestType}</span>
      </div>
    ),
  },
  { key: "location", header: "Location", render: (r: ReportRecord) => <span className="text-body-sm text-on-surface">{r.location}</span> },
  { key: "scoutName", header: "Scout Name", render: (r: ReportRecord) => <span className="text-body-sm text-on-surface">{r.scoutName}</span> },
  { key: "status", header: "Status", render: (r: ReportRecord) => <StatusPill variant={r.status === "verified" ? "verified" : r.status === "pending" ? "pending" : "inactive"} label={r.status === "verified" ? "Verified" : r.status === "pending" ? "Pending" : "Inactive"} /> },
  { key: "details", header: "", render: () => <button className="text-body-sm font-semibold text-primary hover:underline cursor-pointer">Details</button> },
];

export default function DataAndReportingPage() {
  return (
    <div>
      <Navbar activeRoute="/reports" role="Region Alpha" />
      <Topbar
        searchPlaceholder="Search reports, pests, locations..."
        rightSlot={null}
      />

      <div className="flex flex-col gap-lg p-lg">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-sm">
          <div>
            <h1 className="text-headline-md font-bold text-on-surface">Data & Reporting</h1>
            <p className="text-body-md text-on-surface-variant">Comprehensive pest outbreak analytics and report management</p>
          </div>
          <div className="flex items-center gap-sm flex-wrap">
            <Button variant="outline" size="sm"><Download size={16} /> CSV</Button>
            <Button variant="outline" size="sm"><Printer size={16} /> PDF</Button>
            <Button variant="primary" size="sm"><Plus size={16} /> New Report</Button>
          </div>
        </div>

        {/* Charts bento row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-md">
          <div className="lg:col-span-7">
            <OutbreakFrequencyChart />
          </div>
          <div className="lg:col-span-5">
            <PestDistributionChart />
          </div>
        </div>

        {/* Data table */}
        <div className="flex flex-col gap-sm">
          <div className="flex flex-wrap items-center gap-2">
            <select className="rounded-lg border border-outline-variant bg-surface-container-lowest px-sm py-xs text-body-sm text-on-surface cursor-pointer">
              <option>All Pest Types</option>
              <option>Locust</option>
              <option>Armyworm</option>
              <option>Fall Armyworm</option>
              <option>Whitefly</option>
            </select>
            <select className="rounded-lg border border-outline-variant bg-surface-container-lowest px-sm py-xs text-body-sm text-on-surface cursor-pointer">
              <option>All Status</option>
              <option>Verified</option>
              <option>Pending</option>
            </select>
            <span className="ml-auto text-body-sm text-on-surface-variant">Showing 1-5 of 248 records</span>
          </div>
          <DataTable columns={columns} data={reports} keyExtractor={(r) => r.id} />
        </div>
      </div>
    </div>
  );
}

"use client";

import { Bug, Sparkles, MapPin, TriangleAlert, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/common/navbar";
import { Topbar } from "@/components/common/topbar";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { statCards, activeAlerts } from "@/features/Dashboard/lib/mock-data";

const MapPanel = dynamic(
  () => import("@/features/Dashboard/components/map-panel").then((m) => m.MapPanel),
  { ssr: false }
);

const iconMap: Record<string, React.ReactNode> = {
  "Total Verified Reports": <Sparkles size={20} />,
  "Active Outbreaks": <Bug size={20} />,
  "Scouts Active This Week": <MapPin size={20} />,
  "New Sightings 24h": <TriangleAlert size={20} />,
};

export default function DashboardPage() {
  return (
    <div>
      <Navbar activeRoute="/" role="Lead Analyst / Region Alpha" />
      <Topbar
        searchPlaceholder="Search reports, pests, locations..."
        rightSlot={
          <Button variant="outline" size="sm">
            <Sparkles size={16} />
            AI Insights
          </Button>
        }
      />

      <div className="flex flex-col gap-lg p-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          {statCards.map((card) => (
            <StatCard
              key={card.label}
              icon={iconMap[card.label]}
              label={card.label}
              value={card.value}
              trend={"trend" in card ? card.trend : undefined}
              trendUp={"trendUp" in card ? card.trendUp : undefined}
              pulse={"pulse" in card ? card.pulse : undefined}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-2 rounded-xl border border-outline-variant bg-surface-container-lowest px-md py-sm">
          <span className="text-body-sm font-semibold text-on-surface-variant self-center">Date Range:</span>
          <button className="flex items-center gap-xs rounded-lg border border-outline-variant px-sm py-xs text-body-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer">
            This Month
            <ChevronDown size={14} />
          </button>
          <span className="text-body-sm font-semibold text-on-surface-variant self-center">Pest Type:</span>
          <button className="flex items-center gap-xs rounded-lg border border-outline-variant px-sm py-xs text-body-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer">
            All
            <ChevronDown size={14} />
          </button>
          <span className="text-body-sm font-semibold text-on-surface-variant self-center">Location:</span>
          <button className="flex items-center gap-xs rounded-lg border border-outline-variant px-sm py-xs text-body-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer">
            All Regions
            <ChevronDown size={14} />
          </button>
          <div className="ml-auto">
            <Button variant="outline" size="sm">Advanced Filters</Button>
          </div>
        </div>

        <MapPanel alerts={activeAlerts} />
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Layers, Plus, Minus, TriangleAlert, X } from "lucide-react";
import { PestActivityMap } from "./pest-activity-map";

interface Alert {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium";
  description: string;
}

interface MapPanelProps {
  alerts: Alert[];
}

export function MapPanel({ alerts }: MapPanelProps) {
  const [isAlertsExpanded, setIsAlertsExpanded] = useState(true);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-lowest">
      <div className="relative h-[400px] lg:h-[480px]">
        {/* Map — absolutely positioned inside the relative wrapper */}
        <PestActivityMap center={[14.5, 121.0]} zoom={10} />

        {/* Overlays — sibling of the map, NOT a child */}
        <div className="absolute inset-0 z-[1001] pointer-events-none">
          <div className="pointer-events-auto size-full relative">
            {/* SVG migration arrows */}
            <svg
              className="absolute inset-0 size-full pointer-events-none"
              viewBox="0 0 800 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M150 320 Q 300 200, 550 180 Q 650 170, 700 140"
                stroke="#ba1a1a"
                strokeWidth="3"
                strokeDasharray="8 6"
                fill="none"
                markerEnd="url(#arrowhead)"
              />
              <path
                d="M200 380 Q 350 280, 500 300 Q 600 320, 680 260"
                stroke="#ba1a1a"
                strokeWidth="2"
                strokeDasharray="6 5"
                fill="none"
                markerEnd="url(#arrowhead2)"
                opacity="0.7"
              />
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#ba1a1a" />
                </marker>
                <marker id="arrowhead2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#ba1a1a" opacity="0.7" />
                </marker>
              </defs>
            </svg>

            {/* Active Alerts card — collapsible below md */}
            <div
              className={`absolute right-4 top-4 w-72 rounded-xl border border-outline-variant bg-surface-container-lowest p-md shadow-lg transition-all duration-150 ${
                isAlertsExpanded ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
              } md:opacity-100 md:scale-100 md:pointer-events-auto`}
            >
              <div className="mb-sm flex items-center gap-sm">
                <TriangleAlert size={18} className="text-error shrink-0" />
                <span className="text-body-md font-bold text-on-surface">Active Alerts</span>
                <span className="ml-auto rounded-full bg-error-container px-sm py-0.5 text-label-md font-semibold text-on-error-container">
                  {alerts.length}
                </span>
                <button
                  onClick={() => setIsAlertsExpanded(false)}
                  className="md:hidden rounded-lg p-0.5 text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer"
                  aria-label="Collapse alerts"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="flex flex-col gap-sm">
                {alerts.map((alert) => (
                  <div key={alert.id} className="rounded-lg bg-surface-container-low p-sm">
                    <div className="flex items-center gap-xs">
                      <span
                        className={`size-2 rounded-full shrink-0 ${
                          alert.severity === "critical" ? "bg-error" : "bg-amber-400"
                        }`}
                      />
                      <span className="text-body-sm font-semibold text-on-surface">
                        {alert.title}
                      </span>
                    </div>
                    <p className="mt-xs text-body-sm text-on-surface-variant">
                      {alert.description}
                    </p>
                    <button className="mt-xs text-body-sm font-semibold text-primary hover:underline cursor-pointer">
                      View details →
                    </button>
                  </div>
                ))}
              </div>
              <button className="mt-sm w-full rounded-lg bg-primary px-md py-sm text-body-sm font-semibold text-on-primary hover:opacity-90 transition-colors cursor-pointer">
                Generate Outbreak Report
              </button>
            </div>

            {/* Collapsed pill — only below md, only when card is collapsed */}
            <button
              onClick={() => setIsAlertsExpanded(true)}
              className={`md:hidden absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-error-container text-on-error-container shadow-lg transition-all duration-150 cursor-pointer ${
                isAlertsExpanded ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"
              }`}
              aria-label="Expand alerts"
            >
              <TriangleAlert size={20} />
              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-error text-[10px] font-bold text-white">
                {alerts.length}
              </span>
            </button>

            {/* Map legend - bottom left */}
            <div className="absolute bottom-4 left-4 rounded-xl border border-outline-variant bg-surface-container-lowest px-md py-sm shadow">
              <span className="mb-xs text-label-md font-semibold text-on-surface-variant uppercase block">
                Density
              </span>
              <div className="flex flex-col gap-xs">
                <div className="flex items-center gap-xs">
                  <span className="size-3 rounded-sm bg-error shrink-0" />
                  <span className="text-body-sm text-on-surface">High</span>
                </div>
                <div className="flex items-center gap-xs">
                  <span className="size-3 rounded-sm bg-amber-400 shrink-0" />
                  <span className="text-body-sm text-on-surface">Medium</span>
                </div>
                <div className="flex items-center gap-xs">
                  <span className="size-3 rounded-sm bg-secondary shrink-0" />
                  <span className="text-body-sm text-on-surface">Low</span>
                </div>
              </div>
            </div>

            {/* Zoom/layers controls - bottom right */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-xs">
              <button className="flex size-8 md:size-9 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer">
                <Plus size={16} />
              </button>
              <button className="flex size-8 md:size-9 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer">
                <Minus size={16} />
              </button>
              <button className="flex size-8 md:size-9 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer">
                <Layers size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

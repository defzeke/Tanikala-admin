"use client";

import { MapPin, Sparkles } from "lucide-react";
import { PestActivityMap } from "@/features/Dashboard/components/pest-activity-map";

export function HeatmapSection() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
      <div className="relative h-[300px]">
        <PestActivityMap center={[14.5, 121.0]} zoom={10} />

        {/* Overlays — sibling of the map, z-index above Leaflet */}
        <div className="absolute inset-0 z-[1001] pointer-events-none">
          <div className="pointer-events-auto size-full relative">
            {/* Legend chips */}
            <div className="absolute top-md left-md flex gap-xs">
              <span className="flex items-center gap-xs rounded-full bg-surface-container-lowest px-sm py-0.5 text-label-md font-semibold shadow">
                <span className="size-2 rounded-full bg-error" /> High Density
              </span>
              <span className="flex items-center gap-xs rounded-full bg-surface-container-lowest px-sm py-0.5 text-label-md font-semibold shadow">
                <span className="size-2 rounded-full bg-secondary" /> Optimal
              </span>
              <span className="flex items-center gap-xs rounded-full bg-surface-container-lowest px-sm py-0.5 text-label-md font-semibold shadow">
                <span className="size-2 rounded-full bg-amber-400" /> Under-served
              </span>
            </div>

            {/* Pulsing pin markers */}
            <div className="absolute top-1/3 left-1/4">
              <div className="relative">
                <div className="size-4 animate-ping rounded-full bg-error/40 absolute" />
                <MapPin size={20} className="relative text-error" />
              </div>
            </div>
            <div className="absolute top-1/2 left-3/4">
              <div className="relative">
                <div className="size-4 animate-ping rounded-full bg-secondary/40 absolute" />
                <MapPin size={20} className="relative text-secondary" />
              </div>
            </div>

            {/* Centered CTA card */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest/90 p-lg text-center shadow-xl backdrop-blur-sm">
                <Sparkles size={32} className="mx-auto text-primary" />
                <h3 className="mt-sm text-headline-sm font-bold text-on-surface">Geospatial Verification Heatmap</h3>
                <p className="mt-xs text-body-md text-on-surface-variant">
                  Launch advanced spatial tools for region analysis
                </p>
                <button className="mt-md rounded-lg bg-primary px-md py-sm text-body-sm font-semibold text-on-primary hover:opacity-90 transition-colors cursor-pointer inline-flex items-center gap-xs">
                  <Sparkles size={16} /> Launch Advanced Spatial Tools
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

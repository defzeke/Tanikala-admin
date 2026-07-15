"use client";

import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

interface PestActivityMapProps {
  center: [number, number];
  zoom: number;
  className?: string;
  children?: React.ReactNode;
}

export function PestActivityMap({ center, zoom, className = "", children }: PestActivityMapProps) {
  return (
    <div className={`relative ${className}`}>
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        attributionControl={false}
        className="size-full"
        style={{ filter: "grayscale(0.6) brightness(0.95)" }}
      >
        <TileLayer
          url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://opentopomap.org">OpenTopoMap</a>'
        />
      </MapContainer>
      {/* Overlays rendered above the map */}
      {children && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="pointer-events-auto size-full">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}

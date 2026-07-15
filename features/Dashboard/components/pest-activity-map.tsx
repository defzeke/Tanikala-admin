"use client";

import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

interface PestActivityMapProps {
  center: [number, number];
  zoom: number;
  className?: string;
}

export function PestActivityMap({ center, zoom, className = "" }: PestActivityMapProps) {
  return (
    <div className={`absolute inset-0 ${className}`}>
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
    </div>
  );
}

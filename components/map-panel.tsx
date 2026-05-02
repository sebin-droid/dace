import { MapPin } from "lucide-react";
import { demoVendors } from "@/lib/sample-data";

export function MapPanel() {
  return (
    <div className="map-grid relative min-h-[420px] overflow-hidden rounded border bg-muted">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(20,184,166,0.2),transparent_28%),radial-gradient(circle_at_70%_65%,rgba(245,158,11,0.18),transparent_25%)]" />
      {demoVendors.map((vendor, index) => (
        <div
          key={vendor.id}
          className="absolute rounded bg-background px-3 py-2 text-xs font-semibold shadow-panel"
          style={{
            left: `${22 + index * 24}%`,
            top: `${28 + (index % 2) * 28}%`
          }}
        >
          <span className="flex items-center gap-2">
            <MapPin className="size-4 text-primary" />
            {vendor.name}
          </span>
        </div>
      ))}
      <div className="absolute bottom-4 left-4 rounded bg-background/95 p-3 text-sm shadow-panel">
        OpenStreetMap-ready layer with category filters, heatmaps, and geofenced market zones.
      </div>
    </div>
  );
}

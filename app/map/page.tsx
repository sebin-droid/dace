import { Layers, LocateFixed, Route } from "lucide-react";
import { MapPanel } from "@/components/map-panel";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { markets } from "@/lib/sample-data";

export default function MarketMapPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Map-first operations</p>
          <h1 className="mt-2 text-3xl font-bold">Market map</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Layers className="size-4" /> Layers</Button>
          <Button variant="outline"><LocateFixed className="size-4" /> Nearby</Button>
          <Button><Route className="size-4" /> Navigate</Button>
        </div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <MapPanel />
        <Card>
          <CardHeader><CardTitle>Market occupancy</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {markets.map((market) => (
              <div key={market.name}>
                <div className="flex justify-between text-sm font-medium">
                  <span>{market.name}</span>
                  <span>{market.occupancy}%</span>
                </div>
                <div className="mt-2 h-2 rounded bg-muted">
                  <div className="h-2 rounded bg-primary" style={{ width: `${market.occupancy}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

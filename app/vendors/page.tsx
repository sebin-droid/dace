import { Filter, Search } from "lucide-react";
import { VendorCard } from "@/components/vendor-card";
import { Button } from "@/components/ui/button";
import { demoVendors } from "@/lib/sample-data";

export default function VendorDirectoryPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Public discovery</p>
          <h1 className="mt-2 text-3xl font-bold">Vendor directory</h1>
          <p className="mt-2 text-muted-foreground">Search by product, category, area, rating, distance, or trust score.</p>
        </div>
        <div className="flex gap-2">
          <div className="flex h-10 min-w-0 items-center gap-2 rounded border bg-background px-3">
            <Search className="size-4 text-muted-foreground" />
            <input className="w-52 bg-transparent text-sm outline-none" placeholder="Search vendors" />
          </div>
          <Button variant="outline">
            <Filter className="size-4" />
            Filters
          </Button>
        </div>
      </div>
      <div className="mt-6 grid gap-4">
        {demoVendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
  );
}

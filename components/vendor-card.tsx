import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type VendorCardProps = {
  vendor: {
    id: string;
    name: string;
    owner: string;
    category: string;
    area: string;
    rating: number;
    status: string;
    products: string[];
  };
};

export function VendorCard({ vendor }: VendorCardProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold">{vendor.name}</h3>
              <Badge tone={vendor.status === "ACTIVE" ? "success" : "warning"}>{vendor.status}</Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{vendor.owner} · {vendor.category}</p>
            <p className="mt-3 flex items-center gap-2 text-sm">
              <MapPin className="size-4 text-primary" />
              {vendor.area}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {vendor.products.map((product) => (
                <span key={product} className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground">
                  {product}
                </span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
            <span className="flex items-center gap-1 text-sm font-semibold">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              {vendor.rating}
            </span>
            <Button asChild variant="outline" size="sm">
              <Link href={`/vendors/${vendor.id}`}>View profile</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

import { notFound } from "next/navigation";
import { Download, QrCode, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { demoVendors } from "@/lib/sample-data";

export default async function VendorProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vendor = demoVendors.find((item) => item.id === id);
  if (!vendor) notFound();

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Badge tone="success">Verified vendor</Badge>
          <h1 className="mt-3 text-3xl font-bold">{vendor.name}</h1>
          <p className="mt-2 text-muted-foreground">{vendor.owner} · {vendor.category} · {vendor.area}</p>
          <p className="mt-3 flex items-center gap-1 font-semibold">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            {vendor.rating} public rating
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <QrCode className="size-4" />
            Verify QR
          </Button>
          <Button>
            <Download className="size-4" />
            Digital pass
          </Button>
        </div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Products and working profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {vendor.products.map((product) => (
                <span key={product} className="rounded bg-muted px-3 py-2 text-sm">{product}</span>
              ))}
            </div>
            <p className="mt-5 text-muted-foreground">
              Licensed street vendor with active market participation, public reputation tracking, document records,
              and municipal verification history.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Trust profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {["Government ID verified", "License active", "No unresolved reports", "QR pass enabled"].map((item) => (
              <div key={item} className="flex items-center justify-between rounded border p-3 text-sm">
                {item}
                <Badge tone="success">OK</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

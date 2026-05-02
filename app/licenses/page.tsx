import { CalendarClock, FileCheck, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LicenseManagementPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Compliance</p>
          <h1 className="mt-2 text-3xl font-bold">License management</h1>
        </div>
        <Button><RefreshCw className="size-4" /> Start renewal</Button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          ["Active", "8,932", "success"],
          ["Pending", "804", "warning"],
          ["Expired", "418", "danger"]
        ].map(([label, value, tone]) => (
          <Card key={label}>
            <CardContent className="p-5">
              <Badge tone={tone as "success" | "warning" | "danger"}>{label}</Badge>
              <p className="mt-3 text-3xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <CardHeader><CardTitle>Upcoming expiries</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {["SV-2026-1042", "SV-2026-1188", "SV-2026-1205"].map((license, index) => (
            <div key={license} className="flex flex-col gap-3 rounded border p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <FileCheck className="size-5 text-primary" />
                <div>
                  <p className="font-semibold">{license}</p>
                  <p className="text-sm text-muted-foreground">Expires in {14 + index * 8} days</p>
                </div>
              </div>
              <Button variant="outline" size="sm"><CalendarClock className="size-4" /> Queue reminder</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

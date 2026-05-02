import { Building2, ClipboardCheck, ShieldAlert, Users } from "lucide-react";
import { AnalyticsChart } from "@/components/charts/analytics-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminPanelPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Municipal command center</p>
          <h1 className="mt-2 text-3xl font-bold">Admin panel</h1>
        </div>
        <Button>Export compliance report</Button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          { icon: Users, label: "Vendor approvals", value: "312 queued" },
          { icon: Building2, label: "Market utilization", value: "78 percent" },
          { icon: ShieldAlert, label: "Fraud signals", value: "9 reviews" }
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="p-5">
              <item.icon className="size-6 text-primary" />
              <p className="mt-4 text-sm text-muted-foreground">{item.label}</p>
              <p className="mt-1 text-2xl font-bold">{item.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader><CardTitle>Revenue and registration analytics</CardTitle></CardHeader>
          <CardContent><AnalyticsChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Approval workflow</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {["ID verification", "Market slot assignment", "License officer review"].map((item) => (
              <div key={item} className="flex items-center justify-between rounded border p-3">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <ClipboardCheck className="size-4 text-primary" />
                  {item}
                </span>
                <Badge tone="warning">Pending</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

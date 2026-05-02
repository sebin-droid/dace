import { AlertTriangle, BadgeCheck, Bell, ClipboardList } from "lucide-react";
import { AnalyticsChart } from "@/components/charts/analytics-chart";
import { MetricCard } from "@/components/metric-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { stats } from "@/lib/sample-data";

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Operations dashboard</p>
          <h1 className="mt-2 text-3xl font-bold">Vendor and market overview</h1>
        </div>
        <Button variant="accent">
          <Bell className="size-4" />
          Send announcement
        </Button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <MetricCard key={stat.label} {...stat} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <CardHeader>
            <CardTitle>Monthly registrations and licenses</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Vendor workspace</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { icon: BadgeCheck, label: "License status", value: "Active until 14 Dec 2026", tone: "success" },
              { icon: ClipboardList, label: "Profile completeness", value: "82 percent", tone: "warning" },
              { icon: AlertTriangle, label: "Open support tickets", value: "1 pending", tone: "neutral" }
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-3 rounded border p-3">
                <div className="flex items-center gap-3">
                  <item.icon className="size-5 text-primary" />
                  <div>
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.value}</p>
                  </div>
                </div>
                <Badge tone={item.tone as "success" | "warning" | "neutral"}>Live</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

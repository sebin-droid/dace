import Link from "next/link";
import { ArrowRight, BadgeCheck, Map, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/metric-card";
import { MapPanel } from "@/components/map-panel";
import { stats } from "@/lib/sample-data";

export default function LandingPage() {
  return (
    <div>
      <section className="border-b bg-[linear-gradient(180deg,rgba(15,159,143,0.10),transparent)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-16">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Municipal SaaS Platform</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-normal sm:text-5xl">
              Street Vendor Management Platform
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Register vendors, issue digital passes, monitor markets, map stalls, track utilities, and support local
              street economies from one accessible command center.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/register">
                  Start registration <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/map">Explore market map</Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: BadgeCheck, label: "QR pass verification" },
                { icon: Map, label: "Map-first market ops" },
                { icon: ShieldCheck, label: "Role-based governance" }
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm font-medium">
                  <item.icon className="size-4 text-primary" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
          <MapPanel />
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <MetricCard key={stat.label} {...stat} />
        ))}
      </section>
    </div>
  );
}

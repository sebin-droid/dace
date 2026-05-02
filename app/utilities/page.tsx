import { ParkingCircle, Plug, Trash2, Waves } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const utilities = [
  { icon: Waves, label: "Water facility", status: "Available", tone: "success" },
  { icon: Plug, label: "Electricity access", status: "Limited", tone: "warning" },
  { icon: Trash2, label: "Waste disposal", status: "Available", tone: "success" },
  { icon: ParkingCircle, label: "Parking", status: "Full", tone: "danger" }
];

export default function UtilitiesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Utility facilities</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {utilities.map((utility) => (
          <Card key={utility.label}>
            <CardContent className="p-5">
              <utility.icon className="size-6 text-primary" />
              <p className="mt-4 font-semibold">{utility.label}</p>
              <Badge className="mt-3" tone={utility.tone as "success" | "warning" | "danger"}>{utility.status}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

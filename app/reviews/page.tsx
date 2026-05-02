import { Flag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReviewsPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Reviews and trust scores</h1>
      <div className="mt-6 grid gap-4">
        {["Helpful vendor and clean stall.", "Fast service during evening rush.", "Needs clearer price display."].map((review, index) => (
          <Card key={review}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {index === 2 ? "3.8" : "4.8"} rating
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-muted-foreground">{review}</p>
              <Button variant="outline" size="sm"><Flag className="size-4" /> Report</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

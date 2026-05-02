import { LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactSupportPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Contact support</h1>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LifeBuoy className="size-5 text-primary" />
            Report complaint or issue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4">
            <input className="h-11 rounded border bg-background px-3" placeholder="Subject" />
            <select className="h-11 rounded border bg-background px-3">
              <option>Vendor issue</option>
              <option>Public complaint</option>
              <option>Utility problem</option>
              <option>Municipality escalation</option>
            </select>
            <textarea className="min-h-32 rounded border bg-background px-3 py-2" placeholder="Describe the issue" />
            <Button type="button">Create support ticket</Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

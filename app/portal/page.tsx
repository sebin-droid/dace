import { ExternalLink, FileText, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function GovernmentPortalPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Government application portal</h1>
      <p className="mt-3 text-muted-foreground">
        Submit pass applications, link external government references, upload documents, and track approval status.
      </p>
      <Card className="mt-6">
        <CardHeader><CardTitle>New street vendor pass application</CardTitle></CardHeader>
        <CardContent>
          <form className="grid gap-4">
            <input className="h-11 rounded border bg-background px-3" placeholder="Vendor ID" />
            <input className="h-11 rounded border bg-background px-3" placeholder="Government portal reference" />
            <button type="button" className="rounded border border-dashed p-4 text-sm text-muted-foreground">
              <FileText className="mx-auto mb-2 size-5" />
              Attach required documents
            </button>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button type="button"><Send className="size-4" /> Submit application</Button>
              <Button type="button" variant="outline"><ExternalLink className="size-4" /> Open government site</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

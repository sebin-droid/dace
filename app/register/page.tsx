import { Camera, FileUp, MapPin, ShieldCheck } from "lucide-react";
import { RegisterForm } from "@/components/auth/register-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RegisterPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Vendor onboarding</p>
        <h1 className="mt-3 text-3xl font-bold">Create a verified vendor profile</h1>
        <p className="mt-4 text-muted-foreground">
          A guided, mobile-first registration flow for identity, business details, documents, location, and market
          participation.
        </p>
        <div className="mt-6 space-y-3">
          {[Camera, FileUp, MapPin, ShieldCheck].map((Icon, index) => (
            <div key={index} className="flex items-center gap-3 rounded border bg-background p-3">
              <Icon className="size-5 text-primary" />
              <span className="text-sm font-medium">
                {["Profile photo", "Government ID upload", "Location tagging", "Admin verification"][index]}
              </span>
            </div>
          ))}
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Registration form</CardTitle>
        </CardHeader>
        <CardContent>
          <RegisterForm />
        </CardContent>
      </Card>
    </section>
  );
}

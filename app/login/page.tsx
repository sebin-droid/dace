import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md items-center px-4 py-10">
      <Card className="w-full">
        <CardHeader>
          <div className="mb-2 flex size-11 items-center justify-center rounded bg-primary text-primary-foreground">
            <LockKeyhole className="size-5" />
          </div>
          <CardTitle>Sign in</CardTitle>
          <p className="text-sm text-muted-foreground">Access vendor, market admin, or municipal officer workspaces.</p>
        </CardHeader>
        <CardContent>
          <LoginForm />
          <p className="mt-4 text-center text-sm text-muted-foreground">
            New vendor? <Link className="font-semibold text-primary" href="/register">Create profile</Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

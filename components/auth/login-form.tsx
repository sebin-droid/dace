"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        setError("");
        startTransition(async () => {
          const result = await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirect: true,
            callbackUrl: "/dashboard"
          });
          if (result?.error) setError("Invalid email or password.");
        });
      }}
    >
      <input name="email" className="h-11 rounded border bg-background px-3" placeholder="Email address" type="email" required />
      <input name="password" className="h-11 rounded border bg-background px-3" placeholder="Password" type="password" required />
      {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}
      <Button type="submit" disabled={pending}>{pending ? "Signing in..." : "Continue"}</Button>
    </form>
  );
}

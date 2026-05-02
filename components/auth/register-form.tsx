"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/constants";

export function RegisterForm() {
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        setMessage("");
        startTransition(async () => {
          const response = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.get("name"),
              email: formData.get("email"),
              phone: formData.get("phone"),
              password: formData.get("password"),
              role: "VENDOR"
            })
          });

          if (!response.ok) {
            setMessage("Registration failed. Check the details and try again.");
            return;
          }

          await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            callbackUrl: "/dashboard"
          });
        });
      }}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        <input name="name" className="h-11 rounded border bg-background px-3" placeholder="Full name" required />
        <input name="phone" className="h-11 rounded border bg-background px-3" placeholder="Mobile number" />
      </div>
      <input name="email" className="h-11 rounded border bg-background px-3" placeholder="Email address" type="email" required />
      <input name="password" className="h-11 rounded border bg-background px-3" placeholder="Password" type="password" minLength={8} required />
      <input name="displayName" className="h-11 rounded border bg-background px-3" placeholder="Business display name" />
      <select name="category" className="h-11 rounded border bg-background px-3">
        {categories.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </select>
      <textarea name="bio" className="min-h-28 rounded border bg-background px-3 py-2" placeholder="Products sold and vendor bio" />
      <div className="grid gap-2 sm:grid-cols-2">
        <button type="button" className="rounded border border-dashed p-4 text-sm text-muted-foreground">
          Upload Aadhaar or government ID
        </button>
        <button type="button" className="rounded border border-dashed p-4 text-sm text-muted-foreground">
          Upload profile photo
        </button>
      </div>
      {message ? <p className="text-sm font-medium text-destructive">{message}</p> : null}
      <Button type="submit" disabled={pending}>{pending ? "Creating profile..." : "Submit for verification"}</Button>
    </form>
  );
}

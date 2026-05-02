import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: {
    default: "Street Vendor Management Platform",
    template: "%s | Street Vendor Management Platform"
  },
  description:
    "Municipal-grade platform for street vendor registration, licensing, market maps, utilities, reviews, and analytics.",
  keywords: [
    "street vendor management",
    "vendor license",
    "municipal markets",
    "street vendor directory",
    "market map"
  ],
  openGraph: {
    title: "Street Vendor Management Platform",
    description: "Digital ecosystem for street vendors, markets, and municipal monitoring.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

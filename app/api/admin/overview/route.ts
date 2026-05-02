import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/authz";

export async function GET() {
  await requireRole(["MARKET_ADMIN", "MUNICIPAL_OFFICER"]);

  const [vendors, licenses, markets, tickets] = await Promise.all([
    prisma.vendor.count(),
    prisma.license.groupBy({ by: ["status"], _count: true }),
    prisma.marketLocation.count(),
    prisma.supportTicket.groupBy({ by: ["status"], _count: true })
  ]);

  return NextResponse.json({ vendors, licenses, markets, tickets });
}

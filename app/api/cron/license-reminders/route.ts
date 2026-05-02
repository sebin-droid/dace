import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const soon = new Date();
  soon.setDate(soon.getDate() + 30);

  const licenses = await prisma.license.findMany({
    where: {
      status: "ACTIVE",
      expiryDate: { lte: soon, gte: new Date() }
    },
    include: { vendor: { include: { user: true } } }
  });

  await prisma.notification.createMany({
    data: licenses.map((license) => ({
      userId: license.vendor.userId,
      channel: "email",
      title: "Vendor license renewal reminder",
      body: `License ${license.licenseNumber} expires soon. Start renewal from your dashboard.`
    }))
  });

  return NextResponse.json({ queued: licenses.length });
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const license = await prisma.license.findUnique({
    where: { id },
    include: {
      vendor: {
        select: {
          displayName: true,
          trustScore: true,
          profilePhotoUrl: true
        }
      }
    }
  });

  if (!license) {
    return NextResponse.json({ valid: false, reason: "License not found" }, { status: 404 });
  }

  const expired = license.expiryDate ? license.expiryDate.getTime() < Date.now() : false;
  return NextResponse.json({
    valid: license.status === "ACTIVE" && !expired,
    status: expired ? "EXPIRED" : license.status,
    licenseNumber: license.licenseNumber,
    vendor: license.vendor,
    expiryDate: license.expiryDate
  });
}

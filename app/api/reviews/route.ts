import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { reviewSchema } from "@/lib/validators";
import { auth } from "@/auth";

export async function POST(request: Request) {
  const session = await auth();
  const parsed = reviewSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const review = await prisma.review.create({
    data: {
      vendorId: parsed.data.vendorId,
      userId: session?.user.id,
      rating: parsed.data.rating,
      comment: parsed.data.comment
    }
  });

  const aggregate = await prisma.review.aggregate({
    where: { vendorId: parsed.data.vendorId },
    _avg: { rating: true }
  });

  await prisma.vendor.update({
    where: { id: parsed.data.vendorId },
    data: { reputationScore: aggregate._avg.rating ?? 0 }
  });

  return NextResponse.json({ review }, { status: 201 });
}

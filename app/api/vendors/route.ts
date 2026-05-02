import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";
import { vendorSchema } from "@/lib/validators";
import { auth } from "@/auth";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? undefined;

  const vendors = await prisma.vendor.findMany({
    where: {
      AND: [
        query
          ? {
              OR: [
                { displayName: { contains: query, mode: "insensitive" } },
                { products: { has: query } },
                { bio: { contains: query, mode: "insensitive" } }
              ]
            }
          : {},
        category ? { category: { slug: category } } : {}
      ]
    },
    include: {
      category: true,
      marketLocation: true,
      geoCoordinate: true,
      licenses: { orderBy: { createdAt: "desc" }, take: 1 }
    },
    orderBy: { reputationScore: "desc" },
    take: 50
  });

  return NextResponse.json({ vendors });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = vendorSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const slug = slugify(parsed.data.displayName);
  const vendor = await prisma.vendor.create({
    data: {
      userId: session.user.id,
      displayName: parsed.data.displayName,
      slug,
      categoryId: parsed.data.categoryId,
      bio: parsed.data.bio,
      products: parsed.data.products,
      businessPhone: parsed.data.businessPhone,
      geoCoordinate:
        parsed.data.latitude && parsed.data.longitude
          ? { create: { latitude: parsed.data.latitude, longitude: parsed.data.longitude } }
          : undefined
    }
  });

  return NextResponse.json({ vendor }, { status: 201 });
}

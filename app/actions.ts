"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { applicationSchema, reviewSchema, vendorSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";

export async function createVendorProfile(formData: FormData) {
  const session = await auth();
  if (!session?.user) {
    return { ok: false, message: "Sign in before creating a vendor profile." };
  }

  const parsed = vendorSchema.safeParse({
    displayName: formData.get("displayName"),
    bio: formData.get("bio"),
    businessPhone: formData.get("businessPhone"),
    products: String(formData.get("products") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  });

  if (!parsed.success) {
    return { ok: false, message: "Check the profile details and try again." };
  }

  await prisma.vendor.create({
    data: {
      userId: session.user.id,
      displayName: parsed.data.displayName,
      slug: slugify(parsed.data.displayName),
      bio: parsed.data.bio,
      businessPhone: parsed.data.businessPhone,
      products: parsed.data.products
    }
  });

  revalidatePath("/dashboard");
  return { ok: true, message: "Vendor profile created." };
}

export async function submitLicenseApplication(formData: FormData) {
  const session = await auth();
  if (!session?.user) {
    return { ok: false, message: "Sign in before submitting an application." };
  }

  const parsed = applicationSchema.safeParse({
    vendorId: formData.get("vendorId"),
    portalReference: formData.get("portalReference")
  });

  if (!parsed.success) {
    return { ok: false, message: "Application details are incomplete." };
  }

  await prisma.application.create({
    data: {
      vendorId: parsed.data.vendorId,
      portalReference: parsed.data.portalReference,
      status: "SUBMITTED",
      submittedAt: new Date()
    }
  });

  revalidatePath("/licenses");
  return { ok: true, message: "Application submitted." };
}

export async function createReview(formData: FormData) {
  const session = await auth();
  const parsed = reviewSchema.safeParse({
    vendorId: formData.get("vendorId"),
    rating: Number(formData.get("rating")),
    comment: formData.get("comment")
  });

  if (!parsed.success) {
    return { ok: false, message: "Review needs a vendor and rating." };
  }

  await prisma.review.create({
    data: {
      vendorId: parsed.data.vendorId,
      userId: session?.user.id,
      rating: parsed.data.rating,
      comment: parsed.data.comment
    }
  });

  revalidatePath(`/vendors/${parsed.data.vendorId}`);
  return { ok: true, message: "Review added." };
}

import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8).optional(),
  password: z.string().min(8),
  role: z.enum(["VENDOR", "MARKET_ADMIN", "MUNICIPAL_OFFICER", "PUBLIC_USER"]).default("VENDOR")
});

export const vendorSchema = z.object({
  displayName: z.string().min(2),
  categoryId: z.string().optional(),
  bio: z.string().max(800).optional(),
  products: z.array(z.string()).default([]),
  businessPhone: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional()
});

export const applicationSchema = z.object({
  vendorId: z.string(),
  portalReference: z.string().optional()
});

export const reviewSchema = z.object({
  vendorId: z.string(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(500).optional()
});

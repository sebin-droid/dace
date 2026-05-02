import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const supportSchema = z.object({
  subject: z.string().min(3),
  description: z.string().min(10),
  priority: z.string().default("normal"),
  marketId: z.string().optional()
});

export async function POST(request: Request) {
  const session = await auth();
  const parsed = supportSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const ticket = await prisma.supportTicket.create({
    data: {
      userId: session?.user.id,
      marketId: parsed.data.marketId,
      subject: parsed.data.subject,
      description: parsed.data.description,
      priority: parsed.data.priority
    }
  });

  return NextResponse.json({ ticket }, { status: 201 });
}

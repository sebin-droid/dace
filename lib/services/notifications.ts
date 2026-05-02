import { prisma } from "@/lib/prisma";

export async function queueNotification(input: {
  userId: string;
  channel: "email" | "sms" | "in_app";
  title: string;
  body: string;
  scheduledAt?: Date;
}) {
  return prisma.notification.create({
    data: {
      userId: input.userId,
      channel: input.channel,
      title: input.title,
      body: input.body,
      scheduledAt: input.scheduledAt
    }
  });
}

export async function queueMarketAnnouncement(userIds: string[], title: string, body: string) {
  if (!userIds.length) return { count: 0 };
  return prisma.notification.createMany({
    data: userIds.map((userId) => ({
      userId,
      channel: "in_app",
      title,
      body
    }))
  });
}

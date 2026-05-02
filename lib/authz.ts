import { auth } from "@/auth";

export async function requireRole(allowed: string[]) {
  const session = await auth();
  if (!session?.user) {
    throw new Response("Unauthorized", { status: 401 });
  }
  if (!allowed.includes(session.user.role)) {
    throw new Response("Forbidden", { status: 403 });
  }
  return session;
}

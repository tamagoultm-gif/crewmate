import "server-only";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/** The Creator record owned by the currently logged-in user, or null. */
export async function getSessionCreator() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return null;
  return prisma.creator.findUnique({ where: { userId } });
}

/** Like getSessionCreator but throws if there is none (use in server actions). */
export async function requireSessionCreator() {
  const creator = await getSessionCreator();
  if (!creator) throw new Error("Unauthorized");
  return creator;
}

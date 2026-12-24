"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireSessionCreator } from "@/lib/creator-session";

export type FormState = { ok: boolean; message?: string; errors?: Record<string, string> };

function list(formData: FormData, key: string) {
  return String(formData.get(key) || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function str(formData: FormData, key: string) {
  const v = String(formData.get(key) ?? "").trim();
  return v.length ? v : null;
}

// ---------------- Profile ----------------

export async function saveMyProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const me = await requireSessionCreator();

  const displayName = String(formData.get("displayName") || "").trim();
  const profession = String(formData.get("profession") || "").trim();
  if (!displayName) return { ok: false, errors: { displayName: "Name is required" } };
  if (!profession) return { ok: false, errors: { profession: "Profession is required" } };

  const firstName = displayName.split(" ")[0] || displayName;
  const lastName = displayName.split(" ").slice(1).join(" ");

  await prisma.creator.update({
    where: { id: me.id },
    data: {
      displayName,
      firstName,
      lastName,
      profession,
      headline: str(formData, "headline"),
      bio: String(formData.get("bio") || "").trim(),
      location: String(formData.get("location") || "").trim() || "Tunisia",
      city: str(formData, "city"),
      country: str(formData, "country"),
      avatarUrl: str(formData, "avatarUrl"),
      coverUrl: str(formData, "coverUrl"),
      phone: str(formData, "phone"),
      instagram: str(formData, "instagram"),
      tiktok: str(formData, "tiktok"),
      youtube: str(formData, "youtube"),
      website: str(formData, "website"),
      languages: list(formData, "languages"),
      skills: list(formData, "skills"),
      specialties: list(formData, "specialties"),
    },
  });

  const serviceIds = formData.getAll("serviceIds").map(String).filter(Boolean);
  await prisma.creatorService.deleteMany({ where: { creatorId: me.id } });
  if (serviceIds.length) {
    await prisma.creatorService.createMany({
      data: serviceIds.map((serviceId) => ({ creatorId: me.id, serviceId })),
      skipDuplicates: true,
    });
  }

  revalidatePath("/dashboard");
  revalidatePath("/community");
  revalidatePath(`/community/${me.slug}`);
  return { ok: true, message: "Profile saved." };
}

// ---------------- Portfolio ----------------

export async function addMyPortfolioItem(formData: FormData): Promise<FormState> {
  const me = await requireSessionCreator();
  const mediaUrl = String(formData.get("mediaUrl") || "").trim();
  const externalUrl = String(formData.get("externalUrl") || "").trim();
  if (!mediaUrl && !externalUrl) {
    return { ok: false, message: "Upload a photo/video or paste a link first." };
  }

  const count = await prisma.portfolioItem.count({ where: { creatorId: me.id } });
  await prisma.portfolioItem.create({
    data: {
      creatorId: me.id,
      type: String(formData.get("type") || "IMAGE") as never,
      title: String(formData.get("title") || "Untitled"),
      mediaUrl,
      thumbnailUrl: String(formData.get("thumbnailUrl") || "") || null,
      category: String(formData.get("category") || "") || null,
      externalUrl: externalUrl || null,
      sortOrder: count,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/community");
  revalidatePath(`/community/${me.slug}`);
  return { ok: true };
}

export async function deleteMyPortfolioItem(id: string): Promise<FormState> {
  const me = await requireSessionCreator();
  // Scope the delete to the owner so one creator can't delete another's items.
  await prisma.portfolioItem.deleteMany({ where: { id, creatorId: me.id } });
  revalidatePath("/dashboard");
  revalidatePath("/community");
  revalidatePath(`/community/${me.slug}`);
  return { ok: true };
}

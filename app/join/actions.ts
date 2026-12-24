"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { signIn } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export type JoinState = { ok: boolean; message?: string; errors?: Record<string, string> };

const schema = z.object({
  displayName: z.string().trim().min(2, "Please enter your name"),
  profession: z.string().trim().min(2, "Please enter what you do"),
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

async function uniqueSlug(base: string): Promise<string> {
  const root = slugify(base) || "creator";
  let slug = root;
  let n = 1;
  // Try root, root-2, root-3, … until free.
  while (await prisma.creator.findUnique({ where: { slug }, select: { id: true } })) {
    n += 1;
    slug = `${root}-${n}`;
  }
  return slug;
}

export async function registerCreator(_prev: JoinState, formData: FormData): Promise<JoinState> {
  const parsed = schema.safeParse({
    displayName: formData.get("displayName"),
    profession: formData.get("profession"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return { ok: false, errors };
  }

  const { displayName, profession, email, password } = parsed.data;
  const emailLower = email.toLowerCase();

  const existing = await prisma.user.findUnique({ where: { email: emailLower }, select: { id: true } });
  if (existing) {
    return { ok: false, errors: { email: "An account with this email already exists. Try logging in." } };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const slug = await uniqueSlug(displayName);
  const firstName = displayName.split(" ")[0] || displayName;
  const lastName = displayName.split(" ").slice(1).join(" ");

  await prisma.user.create({
    data: {
      email: emailLower,
      name: displayName,
      passwordHash,
      role: "CREATOR",
      creator: {
        create: {
          slug,
          firstName,
          lastName,
          displayName,
          profession,
          bio: "",
          location: "Tunisia",
          country: "Tunisia",
          email: emailLower,
          active: true,
          sortOrder: 50,
        },
      },
    },
  });

  // Auto sign-in and go to the dashboard to complete the profile.
  await signIn("credentials", { email: emailLower, password, redirectTo: "/dashboard" });
  return { ok: true };
}

import Link from "next/link";
import { ArrowLeft, KeyRound } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { CreatorLoginRow } from "@/components/admin/CreatorLoginRow";

export const dynamic = "force-dynamic";

export default async function CreatorLoginsPage() {
  const creators = await prisma.creator.findMany({
    orderBy: [{ sortOrder: "asc" }, { displayName: "asc" }],
    select: {
      id: true,
      displayName: true,
      slug: true,
      avatarUrl: true,
      userId: true,
      user: { select: { email: true } },
    },
  });

  const withLogin = creators.filter((c) => c.userId).length;

  return (
    <div>
      <Link
        href="/admin/creators"
        className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Back to creators
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-night text-white">
          <KeyRound className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-2xl font-black tracking-tight">Creator logins</h1>
          <p className="text-sm text-ink/55">
            {withLogin} of {creators.length} creators have an account.
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-paper-soft p-4 text-sm text-ink/70">
        Click <strong>Create login</strong> to give a creator an account, then copy the email &
        password and send them so they can sign in at <strong>/login</strong> and manage their own
        profile. The password is shown <strong>once</strong>. Use <strong>Reset password</strong> if
        a creator forgets theirs.
      </div>

      <div className="mt-6 space-y-3">
        {creators.map((c) => (
          <CreatorLoginRow
            key={c.id}
            creator={{
              id: c.id,
              displayName: c.displayName,
              slug: c.slug,
              avatarUrl: c.avatarUrl,
              hasLogin: !!c.userId,
              email: c.user?.email ?? null,
            }}
          />
        ))}
      </div>
    </div>
  );
}

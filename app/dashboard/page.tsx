import { redirect } from "next/navigation";
import { getSessionCreator } from "@/lib/creator-session";
import { prisma } from "@/lib/prisma";
import { ProfileForm } from "@/components/dashboard/ProfileForm";
import { PortfolioEditor } from "@/components/dashboard/PortfolioEditor";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const me = await getSessionCreator();
  if (!me) redirect("/login?callbackUrl=/dashboard");

  const [services, cs, portfolio] = await Promise.all([
    prisma.service.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
    prisma.creatorService.findMany({ where: { creatorId: me.id }, select: { serviceId: true } }),
    prisma.portfolioItem.findMany({ where: { creatorId: me.id }, orderBy: { sortOrder: "asc" } }),
  ]);

  const creator = {
    displayName: me.displayName,
    profession: me.profession,
    headline: me.headline,
    bio: me.bio,
    location: me.location,
    city: me.city,
    country: me.country,
    avatarUrl: me.avatarUrl,
    coverUrl: me.coverUrl,
    phone: me.phone,
    instagram: me.instagram,
    tiktok: me.tiktok,
    youtube: me.youtube,
    website: me.website,
    languages: me.languages,
    skills: me.skills,
    specialties: me.specialties,
    serviceIds: cs.map((x) => x.serviceId),
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Hi {me.firstName || me.displayName} 👋</h1>
        <p className="mt-1 text-sm text-ink/55">
          This is your studio. Edit your profile and add your work — changes appear on your public profile right away.
        </p>
      </div>

      <section>
        <h2 className="mb-3 text-lg font-bold">My profile</h2>
        <ProfileForm creator={creator} services={services} />
      </section>

      <section>
        <h2 className="mb-1 text-lg font-bold">My work</h2>
        <p className="mb-3 text-sm text-ink/55">Add your videos and photos. Brands see these on your profile.</p>
        <PortfolioEditor
          items={portfolio.map((p) => ({
            id: p.id,
            type: p.type,
            title: p.title,
            mediaUrl: p.mediaUrl,
            thumbnailUrl: p.thumbnailUrl,
            externalUrl: p.externalUrl,
            category: p.category,
          }))}
        />
      </section>
    </div>
  );
}

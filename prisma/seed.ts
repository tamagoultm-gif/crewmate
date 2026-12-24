import { PrismaClient, PortfolioType } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SERVICES } from "../lib/constants";

const prisma = new PrismaClient();

type SeedPortfolio = {
  type: PortfolioType;
  title: string;
  category: string;
  media: string; // local video path
  thumb: string; // local poster image
  description?: string;
};

type SeedCreator = {
  slug: string;
  firstName: string;
  lastName: string;
  displayName: string;
  profession: string;
  headline: string;
  bio: string;
  location: string;
  city: string;
  country: string;
  avatar: string;
  cover: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
  website?: string;
  languages: string[];
  skills: string[];
  specialties: string[];
  featured?: boolean;
  services: { slug: string; title?: string }[];
  portfolio: SeedPortfolio[];
  reviews: { author: string; role?: string; rating: number; comment: string }[];
};

// Helper to build the 3 portfolio videos for a creator from local uploads.
const videos = (slug: string, cats: [string, string, string]): SeedPortfolio[] =>
  [1, 2, 3].map((n) => ({
    type: PortfolioType.VIDEO,
    title: `UGC video ${n}`,
    category: cats[n - 1],
    media: `/uploads/${slug}/${slug}-${n}.mp4`,
    thumb: `/uploads/${slug}/${slug}-${n}.jpg`,
  }));

const CREATORS: SeedCreator[] = [
  {
    slug: "nour",
    firstName: "Nour",
    lastName: "",
    displayName: "Nour",
    profession: "UGC Creator",
    headline: "Authentic short-form content that feels native to the feed.",
    bio: "Nour is a UGC creator producing authentic, scroll-stopping short-form videos for brands. She specialises in relatable, on-camera content — product demos, try-ons and lifestyle clips — crafted for TikTok and Instagram Reels.",
    location: "Tunisia",
    city: "Tunis",
    country: "Tunisia",
    avatar: "/uploads/nour/nour-avatar.jpg",
    cover: "/uploads/nour/nour-cover.jpg",
    languages: ["Arabic", "French", "English"],
    skills: ["UGC", "On-camera presenting", "Short-form video", "Trend research"],
    specialties: ["UGC", "Lifestyle", "Reels"],
    featured: true,
    services: [
      { slug: "ugc", title: "UGC packages" },
      { slug: "reels", title: "Instagram Reels" },
      { slug: "social-media-content" },
    ],
    portfolio: videos("nour", ["Lifestyle", "Product", "Reels"]),
    reviews: [],
  },
  {
    slug: "ranime",
    firstName: "Ranime",
    lastName: "",
    displayName: "Ranime",
    profession: "UGC Creator",
    headline: "Beauty & lifestyle UGC that converts.",
    bio: "Ranime creates user-generated content with a bright, modern aesthetic. From beauty routines to unboxings and testimonials, she delivers content that feels real and performs across social platforms.",
    location: "Tunisia",
    city: "Tunis",
    country: "Tunisia",
    avatar: "/uploads/ranime/ranime-avatar.jpg",
    cover: "/uploads/ranime/ranime-cover.jpg",
    languages: ["Arabic", "French", "English"],
    skills: ["UGC", "Beauty content", "Storytelling", "Editing"],
    specialties: ["UGC", "Beauty", "Social Media Content"],
    featured: true,
    services: [
      { slug: "ugc", title: "UGC packages" },
      { slug: "social-media-content", title: "TikTok content" },
      { slug: "reels" },
    ],
    portfolio: videos("ranime", ["Beauty", "Lifestyle", "Reels"]),
    reviews: [],
  },
  {
    slug: "mariem",
    firstName: "Mariem",
    lastName: "",
    displayName: "Mariem",
    profession: "UGC Creator",
    headline: "Fashion & lifestyle content with a personal touch.",
    bio: "Mariem is a UGC creator focused on fashion and lifestyle. She produces try-on hauls, styling videos and day-in-the-life content that help brands tell their story in an authentic, relatable way.",
    location: "Tunisia",
    city: "Tunis",
    country: "Tunisia",
    avatar: "/uploads/mariem/mariem-avatar.jpg",
    cover: "/uploads/mariem/mariem-cover.jpg",
    languages: ["Arabic", "French", "English"],
    skills: ["UGC", "Fashion content", "Styling", "On-camera presenting"],
    specialties: ["UGC", "Fashion", "Lifestyle"],
    featured: true,
    services: [
      { slug: "ugc", title: "UGC packages" },
      { slug: "social-media-content" },
      { slug: "reels" },
    ],
    portfolio: videos("mariem", ["Fashion", "Lifestyle", "Reels"]),
    reviews: [],
  },
  {
    slug: "eya",
    firstName: "Eya",
    lastName: "",
    displayName: "Eya",
    profession: "UGC Creator",
    headline: "Relatable everyday content for modern brands.",
    bio: "Eya is a UGC creator making honest, everyday content — food, lifestyle and product moments that feel genuine. Her natural on-camera presence makes her content easy to trust and easy to share.",
    location: "Tunisia",
    city: "Tunis",
    country: "Tunisia",
    avatar: "/uploads/eya/eya-avatar.jpg",
    cover: "/uploads/eya/eya-cover.jpg",
    languages: ["Arabic", "French", "English"],
    skills: ["UGC", "Lifestyle content", "Short-form video", "Copywriting"],
    specialties: ["UGC", "Food", "Lifestyle"],
    services: [
      { slug: "ugc", title: "UGC packages" },
      { slug: "social-media-content" },
      { slug: "reels" },
    ],
    portfolio: videos("eya", ["Lifestyle", "Food", "Reels"]),
    reviews: [],
  },
  {
    slug: "eya-2",
    firstName: "Eya",
    lastName: "",
    displayName: "Eya 2",
    profession: "UGC Creator",
    headline: "Social-first UGC made to stop the scroll.",
    bio: "Eya is a UGC creator who specialises in social-first, trend-driven content. She produces punchy short-form videos optimised for discovery on TikTok and Instagram Reels.",
    location: "Tunisia",
    city: "Tunis",
    country: "Tunisia",
    avatar: "/uploads/eya-2/eya-2-avatar.jpg",
    cover: "/uploads/eya-2/eya-2-cover.jpg",
    languages: ["Arabic", "French", "English"],
    skills: ["UGC", "Trend spotting", "Short-form video", "Editing"],
    specialties: ["UGC", "Social Media Content", "Reels"],
    services: [
      { slug: "ugc", title: "UGC packages" },
      { slug: "social-media-content" },
      { slug: "reels" },
    ],
    portfolio: videos("eya-2", ["Social", "Lifestyle", "Reels"]),
    reviews: [],
  },
  {
    slug: "arij",
    firstName: "Arij",
    lastName: "",
    displayName: "Arij",
    profession: "UGC Creator",
    headline: "Product-focused UGC that drives action.",
    bio: "Arij is a UGC creator specialising in product-focused content — demos, reviews and testimonials that showcase a product clearly and persuasively. Her content is clean, direct and built to convert.",
    location: "Tunisia",
    city: "Tunis",
    country: "Tunisia",
    avatar: "/uploads/arij/arij-avatar.jpg",
    cover: "/uploads/arij/arij-cover.jpg",
    languages: ["Arabic", "French", "English"],
    skills: ["UGC", "Product content", "Reviews", "On-camera presenting"],
    specialties: ["UGC", "Product", "Social Media Content"],
    services: [
      { slug: "ugc", title: "UGC packages" },
      { slug: "social-media-content" },
      { slug: "reels" },
    ],
    portfolio: videos("arij", ["Product", "Lifestyle", "Reels"]),
    reviews: [],
  },
];

async function main() {
  console.log("🌱 Seeding Crewmate…");

  // Admin user
  const adminEmail = process.env.ADMIN_EMAIL || "admin@crewmate.studio";
  const adminPassword = process.env.ADMIN_PASSWORD || "crewmate123";
  const passwordHash = await bcrypt.hash(adminPassword, 10);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, role: "ADMIN" },
    create: { email: adminEmail, name: "Crewmate Admin", passwordHash, role: "ADMIN" },
  });
  console.log(`  ✓ Admin: ${adminEmail} / ${adminPassword}`);

  // Services
  const serviceMap = new Map<string, string>();
  for (let i = 0; i < SERVICES.length; i++) {
    const s = SERVICES[i];
    const rec = await prisma.service.upsert({
      where: { slug: s.slug },
      update: { name: s.name, description: s.description, icon: s.icon, sortOrder: i },
      create: { name: s.name, slug: s.slug, description: s.description, icon: s.icon, sortOrder: i },
    });
    serviceMap.set(s.slug, rec.id);
  }
  console.log(`  ✓ ${SERVICES.length} services`);

  // Site settings
  const settings: Record<string, string> = {
    stat_creators: `${CREATORS.length}`,
    stat_projects: "20+",
    stat_content_types: String(SERVICES.length),
    stat_clients: "15+",
    contact_email: "hello@crewmate.studio",
    contact_phone: "+216 55 000 000",
    contact_location: "Tunis, Tunisia",
    contact_instagram: "@crewmate.studio",
  };
  for (const [key, value] of Object.entries(settings)) {
    await prisma.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  console.log(`  ✓ Site settings`);

  // Remove the old fake demo requests / contacts (leave any real submissions).
  const fakeRequestEmails = ["julie@novacosmetics.com", "karim@saharatours.tn"];
  const fakeRequests = await prisma.projectRequest.findMany({
    where: { email: { in: fakeRequestEmails } },
    select: { id: true },
  });
  for (const r of fakeRequests) {
    await prisma.selectedCreator.deleteMany({ where: { requestId: r.id } });
    await prisma.projectRequest.delete({ where: { id: r.id } });
  }
  await prisma.contactMessage.deleteMany({
    where: { email: { in: ["amira@example.com", "david@brandco.com"] } },
  });
  if (fakeRequests.length) console.log(`  ✓ Removed ${fakeRequests.length} fake demo request(s) + fake contacts`);

  // Remove any creators that are no longer in the seed (clears old fake data).
  const keepSlugs = CREATORS.map((c) => c.slug);
  const stale = await prisma.creator.findMany({
    where: { slug: { notIn: keepSlugs } },
    select: { id: true, slug: true },
  });
  for (const s of stale) {
    await prisma.creatorService.deleteMany({ where: { creatorId: s.id } });
    await prisma.portfolioItem.deleteMany({ where: { creatorId: s.id } });
    await prisma.review.deleteMany({ where: { creatorId: s.id } });
    await prisma.selectedCreator.deleteMany({ where: { creatorId: s.id } });
    await prisma.creator.delete({ where: { id: s.id } });
  }
  if (stale.length) console.log(`  ✓ Removed ${stale.length} old creator(s): ${stale.map((s) => s.slug).join(", ")}`);

  // Creators
  for (let i = 0; i < CREATORS.length; i++) {
    const c = CREATORS[i];
    const slug = c.slug;

    // Reset relations for idempotent re-seed
    const existing = await prisma.creator.findUnique({ where: { slug } });
    if (existing) {
      await prisma.creatorService.deleteMany({ where: { creatorId: existing.id } });
      await prisma.portfolioItem.deleteMany({ where: { creatorId: existing.id } });
      await prisma.review.deleteMany({ where: { creatorId: existing.id } });
    }

    const avg = c.reviews.length
      ? c.reviews.reduce((sum, r) => sum + r.rating, 0) / c.reviews.length
      : 0;

    const creator = await prisma.creator.upsert({
      where: { slug },
      update: {
        firstName: c.firstName,
        lastName: c.lastName,
        displayName: c.displayName,
        profession: c.profession,
        headline: c.headline,
        bio: c.bio,
        location: c.location,
        city: c.city,
        country: c.country,
        avatarUrl: c.avatar,
        coverUrl: c.cover,
        instagram: c.instagram ?? null,
        tiktok: c.tiktok ?? null,
        youtube: c.youtube ?? null,
        website: c.website ?? null,
        languages: c.languages,
        skills: c.skills,
        specialties: c.specialties,
        featured: c.featured ?? false,
        active: true,
        sortOrder: i,
        ratingAvg: Math.round(avg * 10) / 10,
        reviewsCount: c.reviews.length,
      },
      create: {
        slug,
        firstName: c.firstName,
        lastName: c.lastName,
        displayName: c.displayName,
        profession: c.profession,
        headline: c.headline,
        bio: c.bio,
        location: c.location,
        city: c.city,
        country: c.country,
        avatarUrl: c.avatar,
        coverUrl: c.cover,
        instagram: c.instagram ?? null,
        tiktok: c.tiktok ?? null,
        youtube: c.youtube ?? null,
        website: c.website ?? null,
        languages: c.languages,
        skills: c.skills,
        specialties: c.specialties,
        featured: c.featured ?? false,
        sortOrder: i,
        ratingAvg: Math.round(avg * 10) / 10,
        reviewsCount: c.reviews.length,
        email: `${c.slug}@crewmate.studio`,
      },
    });

    // Services
    for (const s of c.services) {
      const serviceId = serviceMap.get(s.slug);
      if (!serviceId) continue;
      await prisma.creatorService.create({
        data: { creatorId: creator.id, serviceId, title: s.title ?? null },
      });
    }

    // Portfolio
    for (let p = 0; p < c.portfolio.length; p++) {
      const item = c.portfolio[p];
      await prisma.portfolioItem.create({
        data: {
          creatorId: creator.id,
          type: item.type,
          title: item.title,
          description: item.description ?? null,
          mediaUrl: item.media,
          thumbnailUrl: item.thumb,
          category: item.category,
          sortOrder: p,
        },
      });
    }

    // Reviews
    for (const r of c.reviews) {
      await prisma.review.create({
        data: {
          creatorId: creator.id,
          authorName: r.author,
          authorRole: r.role ?? null,
          rating: r.rating,
          comment: r.comment,
        },
      });
    }
  }
  console.log(`  ✓ ${CREATORS.length} creators with portfolio`);

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

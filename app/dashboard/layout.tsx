import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getSessionCreator } from "@/lib/creator-session";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LogoutButton } from "@/components/dashboard/LogoutButton";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const creator = await getSessionCreator();
  if (!creator) redirect("/login?callbackUrl=/dashboard");

  return (
    <div className="min-h-screen bg-paper-soft">
      <header className="sticky top-0 z-40 border-b border-ink/[0.06] bg-paper/80 backdrop-blur-lg">
        <div className="container-page flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-night text-sm font-black text-white">C</span>
            <span className="text-lg font-black tracking-tight">CREWMATE</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href={`/community/${creator.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper-card px-3 py-1.5 text-sm font-medium text-ink/70 hover:text-ink"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">View my public profile</span>
            </Link>
            <ThemeToggle />
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="container-page py-8">{children}</main>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionCreator } from "@/lib/creator-session";
import { JoinForm } from "./JoinForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Become a creator",
  description: "Create your Crewmate profile and get discovered by brands.",
};

export default async function JoinPage() {
  // Already signed in as a creator? Go straight to the studio.
  const creator = await getSessionCreator();
  if (creator) redirect("/dashboard");

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper-soft px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-night text-base font-black text-white">C</span>
          <span className="text-xl font-black tracking-tight">CREWMATE</span>
        </Link>
        <div className="card p-8">
          <h1 className="text-2xl font-bold">Become a creator</h1>
          <p className="mt-1 text-sm text-ink/55">
            Create your profile in seconds. Then add your photos, bio and videos — brands will find you.
          </p>
          <div className="mt-6">
            <JoinForm />
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-ink/55">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-ink underline-offset-2 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}

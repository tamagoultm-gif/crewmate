import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper-soft px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-night text-base font-black text-white">C</span>
          <span className="text-xl font-black tracking-tight">CREWMATE</span>
        </Link>
        <div className="card p-8">
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-ink/55">Log in to manage your creator profile.</p>
          <div className="mt-6">
            <Suspense>
              <LoginForm />
            </Suspense>
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-ink/55">
          New here?{" "}
          <Link href="/join" className="font-semibold text-ink underline-offset-2 hover:underline">Create your profile</Link>
        </p>
      </div>
    </div>
  );
}

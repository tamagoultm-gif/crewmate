"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper-card px-3 py-1.5 text-sm font-medium text-ink/70 hover:text-ink"
    >
      <LogOut className="h-4 w-4" /> Log out
    </button>
  );
}

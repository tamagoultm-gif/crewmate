"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, KeyRound, RotateCcw, Copy, Check } from "lucide-react";
import { setCreatorLogin, type CreatorLoginState } from "@/app/admin/actions";
import { Avatar } from "@/components/ui/Avatar";

const initial: CreatorLoginState = { ok: false };

type Props = {
  creator: {
    id: string;
    displayName: string;
    slug: string;
    avatarUrl: string | null;
    hasLogin: boolean;
    email: string | null;
  };
};

function Submit({ hasLogin, onConfirm }: { hasLogin: boolean; onConfirm: (e: React.MouseEvent) => void }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={onConfirm}
      className={hasLogin ? "btn-outline" : "btn-primary"}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : hasLogin ? (
        <RotateCcw className="h-4 w-4" />
      ) : (
        <KeyRound className="h-4 w-4" />
      )}
      {hasLogin ? "Reset password" : "Create login"}
    </button>
  );
}

export function CreatorLoginRow({ creator }: Props) {
  const [state, action] = useActionState(setCreatorLogin.bind(null, creator.id), initial);
  const [copied, setCopied] = useState(false);

  const confirmReset = (e: React.MouseEvent) => {
    if (creator.hasLogin) {
      const ok = window.confirm(
        `Reset ${creator.displayName}'s password? Their current password will stop working.`
      );
      if (!ok) e.preventDefault();
    }
  };

  const copy = async () => {
    if (!state.email || !state.password) return;
    await navigator.clipboard.writeText(`Email: ${state.email}\nPassword: ${state.password}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card p-4">
      <div className="flex flex-wrap items-center gap-3">
        <Avatar name={creator.displayName} src={creator.avatarUrl} size={44} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{creator.displayName}</p>
          <p className="truncate text-xs text-ink/50">
            {creator.hasLogin ? creator.email : "No login yet"}
          </p>
        </div>
        <span
          className={
            "rounded-full px-2.5 py-1 text-xs font-semibold " +
            (creator.hasLogin ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700")
          }
        >
          {creator.hasLogin ? "Has login" : "No login"}
        </span>
        <form action={action}>
          <Submit hasLogin={creator.hasLogin} onConfirm={confirmReset} />
        </form>
      </div>

      {state.ok && state.password && (
        <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            {state.message} — copy & send these now (shown once)
          </p>
          <div className="mt-2 grid gap-1 font-mono text-sm text-ink">
            <div>
              <span className="text-ink/50">Email:&nbsp;&nbsp;</span>
              {state.email}
            </div>
            <div>
              <span className="text-ink/50">Password:</span> {state.password}
            </div>
          </div>
          <button type="button" onClick={copy} className="btn-outline mt-3 h-9 text-xs">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy both"}
          </button>
        </div>
      )}

      {state.message && !state.ok && (
        <p className="mt-2 text-sm text-rose-500">{state.message}</p>
      )}
    </div>
  );
}

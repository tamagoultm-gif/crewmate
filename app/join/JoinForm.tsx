"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, UserPlus } from "lucide-react";
import { registerCreator, type JoinState } from "./actions";

const initial: JoinState = { ok: false };

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary w-full justify-center">
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
      Create my profile
    </button>
  );
}

export function JoinForm() {
  const [state, action] = useActionState(registerCreator, initial);
  const err = state.errors ?? {};

  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="label" htmlFor="displayName">Your name</label>
        <input id="displayName" name="displayName" className="input" placeholder="e.g. Nour" required />
        {err.displayName && <p className="mt-1 text-xs text-rose-500">{err.displayName}</p>}
      </div>
      <div>
        <label className="label" htmlFor="profession">What you do</label>
        <input id="profession" name="profession" className="input" placeholder="UGC Creator" required />
        {err.profession && <p className="mt-1 text-xs text-rose-500">{err.profession}</p>}
      </div>
      <div>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" className="input" placeholder="you@email.com" required />
        {err.email && <p className="mt-1 text-xs text-rose-500">{err.email}</p>}
      </div>
      <div>
        <label className="label" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" className="input" placeholder="At least 6 characters" required />
        {err.password && <p className="mt-1 text-xs text-rose-500">{err.password}</p>}
      </div>
      <Submit />
    </form>
  );
}

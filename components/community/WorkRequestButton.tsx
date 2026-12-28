"use client";

import { useEffect, useState } from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Plus, X, Send, CheckCircle2 } from "lucide-react";
import { submitCreatorRequest, type ActionState } from "@/app/actions/public";
import { cn } from "@/lib/utils";

const initial: ActionState = { ok: false };

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary w-full justify-center">
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
      Send request
    </button>
  );
}

type Props = {
  creator: { id: string; firstName: string; displayName: string };
  variant?: "profile" | "card";
  className?: string;
};

export function WorkRequestButton({ creator, variant = "profile", className }: Props) {
  const [open, setOpen] = useState(false);
  const [state, action] = useActionState(submitCreatorRequest.bind(null, creator.id), initial);
  const err = state.errors ?? {};

  // Lock body scroll while the modal is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Close automatically a moment after a successful send.
  useEffect(() => {
    if (open && state.ok) {
      const t = setTimeout(() => setOpen(false), 2600);
      return () => clearTimeout(t);
    }
  }, [open, state.ok]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          variant === "profile" ? "btn btn-accent w-full sm:w-auto" : "btn-primary",
          className
        )}
      >
        <Plus className="h-4 w-4" /> Work with {creator.firstName}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-md rounded-t-3xl bg-paper p-6 shadow-card sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-ink/50 transition hover:bg-paper-soft hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>

            {state.ok ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                <h3 className="mt-3 text-lg font-bold">Request sent!</h3>
                <p className="mt-1 text-sm text-ink/60">{state.message}</p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-black tracking-tight">Work with {creator.displayName}</h3>
                <p className="mt-1 text-sm text-ink/60">
                  Fill in your details and the Crewmate team will connect you.
                </p>

                <form action={action} className="mt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label" htmlFor="wr-firstName">First name *</label>
                      <input id="wr-firstName" name="firstName" className="input" placeholder="Your first name" required />
                      {err.firstName && <p className="mt-1 text-xs text-rose-500">{err.firstName}</p>}
                    </div>
                    <div>
                      <label className="label" htmlFor="wr-lastName">Last name *</label>
                      <input id="wr-lastName" name="lastName" className="input" placeholder="Your last name" required />
                      {err.lastName && <p className="mt-1 text-xs text-rose-500">{err.lastName}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="label" htmlFor="wr-phone">Phone / WhatsApp *</label>
                    <input
                      id="wr-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      className="input"
                      placeholder="+216 00 000 000"
                      required
                    />
                    {err.phone && <p className="mt-1 text-xs text-rose-500">{err.phone}</p>}
                  </div>

                  <div>
                    <label className="label" htmlFor="wr-reason">Why do you want to work together? *</label>
                    <textarea
                      id="wr-reason"
                      name="reason"
                      rows={4}
                      className="input resize-none"
                      placeholder="Tell us about your project and what you need…"
                      required
                    />
                    {err.reason && <p className="mt-1 text-xs text-rose-500">{err.reason}</p>}
                  </div>

                  {state.message && !state.ok && (
                    <p className="text-sm text-rose-500">{state.message}</p>
                  )}

                  <Submit />
                  <p className="text-center text-xs text-ink/40">
                    Your request goes straight to the Crewmate team — not shared publicly.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

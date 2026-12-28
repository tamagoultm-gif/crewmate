"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Save } from "lucide-react";
import { saveMyProfile, type FormState } from "@/app/dashboard/actions";
import { useToast } from "@/components/ui/Toast";
import { FileUpload } from "@/components/admin/FileUpload";

type Service = { id: string; name: string };
type CreatorData = {
  displayName: string;
  profession: string;
  headline: string | null;
  bio: string;
  location: string;
  city: string | null;
  country: string | null;
  avatarUrl: string | null;
  coverUrl: string | null;
  phone: string | null;
  instagram: string | null;
  tiktok: string | null;
  youtube: string | null;
  website: string | null;
  languages: string[];
  skills: string[];
  specialties: string[];
  serviceIds: string[];
};

const initial: FormState = { ok: false };

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary">
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
      Save my profile
    </button>
  );
}

function Text({
  label, name, defaultValue, placeholder, type = "text", error, required, full,
}: {
  label: string; name: string; defaultValue?: string | number | null;
  placeholder?: string; type?: string; error?: string; required?: boolean; full?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="label" htmlFor={name}>
        {label} {required && <span className="text-brand-600">*</span>}
      </label>
      <input id={name} name={name} type={type} defaultValue={defaultValue ?? ""} placeholder={placeholder} className="input" />
      {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
    </div>
  );
}

export function ProfileForm({ creator, services }: { creator: CreatorData; services: Service[] }) {
  const [state, formAction] = useActionState(saveMyProfile, initial);
  const { toast } = useToast();

  useEffect(() => {
    if (state.ok && state.message) toast(state.message, "success");
    else if (state.message && !state.ok) toast(state.message, "error");
  }, [state, toast]);

  const err = state.errors ?? {};
  const activeServiceIds = new Set(creator.serviceIds);

  return (
    <form action={formAction} className="space-y-6">
      <section className="card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink/50">About you</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Text label="Name shown on your profile" name="displayName" defaultValue={creator.displayName} error={err.displayName} required />
          <Text label="What you do" name="profession" defaultValue={creator.profession} placeholder="UGC Creator" error={err.profession} required />
          <Text label="Location" name="location" defaultValue={creator.location} placeholder="Tunis, Tunisia" />
          <Text label="City" name="city" defaultValue={creator.city} />
          <Text label="Short headline" name="headline" defaultValue={creator.headline} placeholder="One line about your work" full />
          <div className="sm:col-span-2">
            <label className="label" htmlFor="bio">Biography</label>
            <textarea id="bio" name="bio" rows={5} defaultValue={creator.bio ?? ""} placeholder="Tell brands about yourself and your work…" className="input resize-y" />
          </div>
        </div>
      </section>

      <section className="card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink/50">Your photos</h2>
        <p className="mt-1 text-xs text-ink/40">Upload from your phone or computer.</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-[200px_1fr]">
          <FileUpload name="avatarUrl" label="Profile picture" initialUrl={creator.avatarUrl} accept="image" aspect="square" />
          <FileUpload name="coverUrl" label="Cover image" initialUrl={creator.coverUrl} accept="image" aspect="wide" />
        </div>
      </section>

      <section className="card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink/50">Contact & socials</h2>
        <p className="mt-1 text-xs text-ink/50">
          🔒 Private — these are only visible to the Crewmate team, never shown on your public profile.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Text label="Phone" name="phone" defaultValue={creator.phone} />
          <Text label="Instagram URL" name="instagram" defaultValue={creator.instagram} />
          <Text label="TikTok URL" name="tiktok" defaultValue={creator.tiktok} />
          <Text label="YouTube URL" name="youtube" defaultValue={creator.youtube} />
          <Text label="Website / Facebook link" name="website" defaultValue={creator.website} full />
        </div>
      </section>

      <section className="card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink/50">Skills & tags</h2>
        <div className="mt-4 grid gap-4">
          <Text label="Languages (comma separated)" name="languages" defaultValue={creator.languages.join(", ")} placeholder="Arabic, French, English" />
          <Text label="Skills (comma separated)" name="skills" defaultValue={creator.skills.join(", ")} placeholder="UGC, Editing, On-camera" />
          <Text label="Specialties (comma separated)" name="specialties" defaultValue={creator.specialties.join(", ")} placeholder="Reels, Beauty, Fashion" />
        </div>

        <h3 className="mt-6 text-xs font-semibold uppercase tracking-wide text-ink/40">Services you offer</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {services.map((s) => (
            <label key={s.id} className="flex cursor-pointer items-center gap-2 rounded-full border border-ink/10 bg-paper-card px-3 py-1.5 text-sm has-[:checked]:border-ink has-[:checked]:bg-night has-[:checked]:text-white">
              <input type="checkbox" name="serviceIds" value={s.id} defaultChecked={activeServiceIds.has(s.id)} className="sr-only" />
              {s.name}
            </label>
          ))}
        </div>
      </section>

      <div className="flex items-center gap-3">
        <Submit />
      </div>
    </form>
  );
}

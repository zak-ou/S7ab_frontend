"use client";

import { useActionState, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { savePreferences, saveProfile } from "../profile-actions";
import { lifestyles, pets, profileTypes, smoking, type Preferences, type ProfileDetails } from "../profile-data";

function options(values: Record<string, string>) {
  return Object.entries(values).map(([value, label]) => <option key={value} value={value}>{label}</option>);
}

function Feedback({ error, success }: { error: string; success?: boolean }) {
  if (error) return <p role="alert" className="text-destructive">{error}</p>;
  return success ? <p role="status">Modifications enregistrées.</p> : null;
}

const panel = "min-w-0 space-y-4 rounded-panel border border-border bg-white p-5 sm:p-6";

export function ProfileForm({ profile }: { profile?: ProfileDetails }) {
  const [draft, setDraft] = useState({ city: profile?.city ?? "", bio: profile?.bio ?? "", type: profile?.profileType ?? "STUDENT" });
  const [state, action, pending] = useActionState(saveProfile.bind(null, Boolean(profile)), { error: "" });
  return <form action={action} className={panel}>
    <h2 className="text-xl font-semibold">Présentation publique</h2>
    <Input name="city" label="Ville" required maxLength={100} value={draft.city} onChange={e => setDraft({ ...draft, city: e.target.value })} />
    <Select name="profileType" label="Type de profil" value={draft.type} onChange={e => setDraft({ ...draft, type: e.target.value as typeof draft.type })}>{options(profileTypes)}</Select>
    <Textarea name="bio" label="Présentation" maxLength={1000} value={draft.bio} onChange={e => setDraft({ ...draft, bio: e.target.value })} />
    <Feedback {...state} />
    <SubmitButton pending={pending} label="Enregistrer le profil" />
  </form>;
}

export function PreferencesForm({ initial }: { initial?: Preferences }) {
  const [state, action, pending] = useActionState(savePreferences, { error: "" });
  return <form id="preferences" action={action} className={panel}>
    <h2 className="text-xl font-semibold">Préférences privées</h2>
    <Input name="preferredCity" label="Ville recherchée" required maxLength={100} defaultValue={initial?.preferredCity} />
    <Input name="preferredNeighborhood" label="Quartier recherché (facultatif)" maxLength={120} defaultValue={initial?.preferredNeighborhood ?? ""} />
    <div className="grid gap-4 sm:grid-cols-2">
      <Input name="budgetMin" label="Budget minimum (DH)" type="number" min="0" step="0.01" required defaultValue={initial?.budgetMin} />
      <Input name="budgetMax" label="Budget maximum (DH)" type="number" min="0" step="0.01" required defaultValue={initial?.budgetMax} />
    </div>
    <Input name="desiredMoveInDate" label="Date d’entrée souhaitée" type="date" defaultValue={initial?.desiredMoveInDate ?? ""} />
    <Select name="lifestylePreference" label="Mode de vie" defaultValue={initial?.lifestylePreference ?? "ANY"}>{options(lifestyles)}</Select>
    <Select name="smokingPreference" label="Tabac" defaultValue={initial?.smokingPreference ?? "ANY"}>{options(smoking)}</Select>
    <Select name="petsPreference" label="Animaux" defaultValue={initial?.petsPreference ?? "ANY"}>{options(pets)}</Select>
    <Feedback {...state} />
    <SubmitButton pending={pending} label="Enregistrer les préférences" />
  </form>;
}

"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { advance, moderate, propose, writeReview } from "../actions";

export function InvitationForm({ participant }: { participant: string }) {
  const [message, action, pending] = useActionState(propose.bind(null, participant), "");
  return <details className="rounded-panel border border-border bg-white p-4">
    <summary className="cursor-pointer font-semibold">Confirmer une ancienne colocation</summary>
    <form action={action} className="mt-4 space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Input required type="date" name="startDate" label="Date de début" />
        <Input required type="date" name="endDate" label="Date de fin" />
      </div>
      <SubmitButton label="Inviter à confirmer" pending={pending} />
      {message && <p role="status">{message}</p>}
    </form>
  </details>;
}

export function ExperienceActions({ id, command, cancel }: { id: string; command?: "confirm" | "complete"; cancel: boolean }) {
  const [message, action, pending] = useActionState(advance.bind(null, id), "");
  if (!command && !cancel) return null;
  return <form action={action} className="flex flex-wrap gap-3">
    {command && <Button type="submit" name="decision" value={command} disabled={pending}>{command === "confirm" ? "Confirmer la période" : "Confirmer la fin"}</Button>}
    {cancel && <Button type="submit" name="decision" value="cancel" variant="outline" disabled={pending}>Annuler l’expérience</Button>}
    {message && <p role="status" className="w-full">{message}</p>}
  </form>;
}

export function ReviewForm({ target, experience }: { target: string; experience: string }) {
  const [message, action, pending] = useActionState(writeReview.bind(null, target, experience), "");
  return <form action={action} className="space-y-3">
    <Select name="rating" label="Note sur 5" required defaultValue="">
      <option value="">Choisir une note</option>
      {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
    </Select>
    <Textarea name="comment" label="Commentaire (facultatif)" maxLength={2000} />
    <SubmitButton label="Envoyer mon avis" pending={pending} />
    {message && <p role="status">{message}</p>}
  </form>;
}

export function ModerationForm({ id, status }: { id: string; status: string }) {
  const [message, action, pending] = useActionState(moderate.bind(null, id), "");
  return <form action={action} className="space-y-3">
    <Input required name="reason" label="Motif" minLength={10} maxLength={500} />
    <div className="flex flex-wrap gap-3">
      {status !== "PUBLISHED" && <Button type="submit" name="decision" value="PUBLISHED" disabled={pending}>Publier</Button>}
      {status !== "HIDDEN" && <Button type="submit" name="decision" value="HIDDEN" disabled={pending} variant="outline">Masquer</Button>}
    </div>
    {message && <p role="status">{message}</p>}
  </form>;
}

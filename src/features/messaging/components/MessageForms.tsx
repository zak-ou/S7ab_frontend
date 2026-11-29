"use client";

import { useActionState, useEffect } from "react";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { Textarea } from "@/components/ui/Textarea";
import { contact, markRead, send } from "../actions";

export function ContactButton({ id }: { id: string }) {
  const [state, action, pending] = useActionState(contact.bind(null, id), { error: "" });
  return <form action={action} className="space-y-2">
    <SubmitButton label="Contacter" pending={pending} />
    {state.error && <p role="alert">{state.error}</p>}
  </form>;
}

export function MessageComposer({ id }: { id: string }) {
  const [state, action, pending] = useActionState(send.bind(null, id), { error: "" });
  return <form action={action} className="space-y-3">
    <Textarea key={state.sent} name="content" label="Votre message" required maxLength={4000} />
    {state.error && <p role="alert">{state.error}</p>}
    <SubmitButton label="Envoyer" pending={pending} />
  </form>;
}

export function ReadReceipt({ id }: { id: string }) {
  useEffect(() => { void markRead(id); }, [id]);
  return null;
}

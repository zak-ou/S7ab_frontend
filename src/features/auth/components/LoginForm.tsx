"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { loginAccount } from "../actions";

export function LoginForm({ destination = "/my-listings" }: { destination?: string }) {
  const [state, action, pending] = useActionState(loginAccount.bind(null, destination), { error: "" });

  return (
    <form action={action} className="my-6 max-w-lg space-y-4 rounded-2xl border border-stone-200 bg-white p-6">
      <Input required name="email" label="Adresse e-mail" type="email" autoComplete="email" placeholder="nom@example.com" />
      <Input required name="password" label="Mot de passe" type="password" autoComplete="current-password" />
      {state.error && <p role="alert" className="text-red-800">{state.error}</p>}
      <SubmitButton pending={pending} label="Se connecter" />
    </form>
  );
}

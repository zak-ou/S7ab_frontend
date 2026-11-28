"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/Input";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { loginSchema, type LoginValues } from "../schemas/auth";
import { simulateSubmission } from "./simulate";

export function LoginForm() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } =
    useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  return (
    <form noValidate className="my-6 max-w-lg space-y-4 rounded-2xl border border-stone-200 bg-white p-6" onChange={() => setSuccess(false)}
      onSubmit={handleSubmit(async (values) => {
        setSuccess(false);
        if (!await simulateSubmission(values.email)) {
          setError("root", { message: "La simulation a échoué. Réessayez avec une autre adresse." });
          return;
        }
        reset();
        setSuccess(true);
      })}>
      <p className="text-sm text-stone-700">Connexion de démonstration. Utilisez erreur@example.test pour tester un échec.</p>
      <Input required label="Adresse e-mail" type="email" autoComplete="email" placeholder="nom@example.com" {...register("email")} error={errors.email?.message} />
      <Input required label="Mot de passe" type="password" autoComplete="current-password" {...register("password")} error={errors.password?.message} />
      {errors.root && <p role="alert" className="text-red-800">{errors.root.message}</p>}
      <SubmitButton pending={isSubmitting} label="Simuler la connexion" />
      {success && <p role="status">Connexion simulée avec succès.</p>}
    </form>
  );
}

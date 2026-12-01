"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/Input";
import type { z } from "zod";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { accountSchema } from "../schemas/auth";
import { registerAccount } from "../actions";

export function RegisterForm() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } =
    useForm<z.infer<typeof accountSchema>>({ resolver: zodResolver(accountSchema) });

  return (
    <form noValidate className="my-6 max-w-lg space-y-4 rounded-2xl border border-stone-200 bg-white p-6" onChange={() => setSuccess(false)}
      onSubmit={handleSubmit(async (values) => {
        setSuccess(false);
        const result = await registerAccount(values);
        if (result.error) {
          setError("root", { message: result.error });
          return;
        }
        reset();
        setSuccess(true);
      })}>

      <Input required label="Prénom" type="text" autoComplete="given-name" {...register("firstName")} error={errors.firstName?.message} />
      <Input required label="Nom" type="text" autoComplete="family-name" {...register("lastName")} error={errors.lastName?.message} />
      <Input required label="Adresse e-mail" type="email" autoComplete="email" placeholder="nom@example.com" {...register("email")} error={errors.email?.message} />
      <Input required label="Téléphone" type="tel" autoComplete="tel" {...register("phone")} error={errors.phone?.message} />
      <Input required label="Mot de passe" message="12 caractères minimum" type="password" autoComplete="new-password" {...register("password")} error={errors.password?.message} />
      <Input required label="Confirmer le mot de passe" type="password" autoComplete="new-password" {...register("confirmation")} error={errors.confirmation?.message} />
      {errors.root && <p role="alert" className="text-red-800">{errors.root.message}</p>}
      <SubmitButton pending={isSubmitting} label="Créer mon compte" />
      {success && <p role="status">Demande prise en compte. <Link href="/login" className="font-semibold text-primary underline">Connectez-vous pour accéder à votre espace.</Link></p>}
    </form>
  );
}

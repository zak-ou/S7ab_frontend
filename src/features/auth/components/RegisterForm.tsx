"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { registerSchema, type RegisterValues } from "../schemas/auth";
import { simulateSubmission } from "./simulate";

export function RegisterForm() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } =
    useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  return (
    <form noValidate className="my-6 max-w-lg space-y-4 rounded-2xl border border-stone-200 bg-white p-6" onChange={() => setSuccess(false)}
      onSubmit={handleSubmit(async () => {
        setSuccess(false);
        if (!await simulateSubmission()) {
          setError("root", { message: "La simulation a échoué. Réessayez avec une autre adresse." });
          return;
        }
        reset();
        setSuccess(true);
      })}>
      <p className="text-sm text-stone-700">Inscription de démonstration. Utilisez des informations fictives.</p>
      <Input required label="Prénom" type="text" autoComplete="given-name" {...register("firstName")} error={errors.firstName?.message} />
      <Input required label="Nom" type="text" autoComplete="family-name" {...register("lastName")} error={errors.lastName?.message} />
      <Input required label="Adresse e-mail" type="email" autoComplete="email" placeholder="nom@example.com" {...register("email")} error={errors.email?.message} />
      <Input required label="Téléphone" type="tel" autoComplete="tel" {...register("phone")} error={errors.phone?.message} />
      <Input required label="Mot de passe" type="password" autoComplete="new-password" {...register("password")} error={errors.password?.message} />
      <Input required label="Confirmer le mot de passe" type="password" autoComplete="new-password" {...register("confirmation")} error={errors.confirmation?.message} />
      <Select required label="Type de profil" defaultValue="" {...register("profile")} error={errors.profile?.message}>
        <option value="">Choisir un profil</option><option value="student">Étudiant</option>
        <option value="intern">Stagiaire</option><option value="professional">Professionnel</option>
      </Select>
      {errors.root && <p role="alert" className="text-red-800">{errors.root.message}</p>}
      <SubmitButton pending={isSubmitting} label="Simuler l’inscription" />
      {success && <p role="status">Inscription simulée avec succès.</p>}
    </form>
  );
}

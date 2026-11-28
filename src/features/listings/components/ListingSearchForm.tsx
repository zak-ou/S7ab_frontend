"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { genderLabels, listingIntentLabels } from "../types";
import { advancedSearchSchema, type AdvancedFilters } from "../schemas/search";

export function ListingSearchForm({ initial, onApply }: {
  initial: AdvancedFilters;
  onApply: (values: AdvancedFilters) => void;
}) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<AdvancedFilters>({ resolver: zodResolver(advancedSearchSchema), defaultValues: initial });
  return (
    <form noValidate className="space-y-4" onSubmit={handleSubmit(onApply)}>
      <Input label="Ville" type="search" placeholder="Ex. Casablanca" {...register("city")} />
      <Input label="Quartier" placeholder="Ex. Maarif" {...register("neighborhood")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Budget min. (MAD)" inputMode="decimal" {...register("minBudget")} error={errors.minBudget?.message} />
        <Input label="Budget max. (MAD)" inputMode="decimal" {...register("maxBudget")} error={errors.maxBudget?.message} />
      </div>
      <Input type="date" label="Date d’entrée" {...register("availableFrom")} error={errors.availableFrom?.message} />
      <Select label="Type d’annonce" {...register("listingType")} error={errors.listingType?.message}>
        <option value="">Tous les types</option>
        {Object.entries(listingIntentLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      <Select label="Préférence de genre" {...register("genderPreference")}>
        <option value="">Toutes les préférences</option>
        {Object.entries(genderLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      <Select label="Animaux acceptés" {...register("petsAllowed")}>
        <option value="">Indifférent</option><option value="true">Oui</option><option value="false">Non</option>
      </Select>
      <SubmitButton pending={isSubmitting} label="Rechercher" />
    </form>
  );
}

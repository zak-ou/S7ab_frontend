"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { listingIntentLabels } from "@/features/listings/types";
import { searchSchema, type SearchValues } from "@/features/listings/schemas/search";
import { homeSearchHref } from "../home-search";

export function SearchForm() {
  const router = useRouter();
  const [searchError, setSearchError] = useState<string>();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SearchValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: { city: "", minBudget: "", maxBudget: "", listingType: "", availableFrom: "" },
  });

  return <form noValidate className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.25fr_1fr_auto]" onSubmit={handleSubmit((values) => {
    setSearchError(undefined);
    try {
      router.push(homeSearchHref(values));
    } catch {
      setSearchError("La recherche n’a pas pu être lancée. Réessayez.");
    }
  })}>
    <Input label="Ville" placeholder="Ex. Rabat" autoComplete="address-level2" {...register("city")} />
    <Input label="Budget maximum (DH)" type="number" min="0" step="0.01" inputMode="decimal" placeholder="Ex. 3000" {...register("maxBudget")} error={errors.maxBudget?.message} />
    <Select label="Type d’annonce" {...register("listingType")} error={errors.listingType?.message}>
      <option value="">Tous les types</option>
      {Object.entries(listingIntentLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
    </Select>
    <Input label="Disponible à partir du" type="date" {...register("availableFrom")} error={errors.availableFrom?.message} />
    <Button type="submit" loading={isSubmitting}>Rechercher</Button>
    {errors.root && <p role="alert" className="text-sm text-destructive sm:col-span-2 lg:col-span-full">{errors.root.message}</p>}
    {searchError && <p role="alert" className="text-sm text-destructive sm:col-span-2 lg:col-span-full">{searchError}</p>}
  </form>;
}

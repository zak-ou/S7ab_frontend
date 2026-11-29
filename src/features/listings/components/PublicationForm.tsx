"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { saveListing } from "../actions";
import { publicationSchema, type PublicationValues } from "../schemas/publication";
import { PhotoManager } from "./PhotoManager";
import { ListingCard } from "./ListingCard";

export function PublicationForm({ initial, id }: { initial?: PublicationValues; id?: string }) {
  const { register, handleSubmit, formState: { errors } } = useForm<PublicationValues>({
    resolver: zodResolver(publicationSchema), defaultValues: initial ?? { listingType: "OFFER", neighborhood: "" },
  });
  const [preview, setPreview] = useState<PublicationValues>();
  const [saved, setSaved] = useState<{ id: string; active: boolean }>();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const sending = useRef(false);
  async function publish(values: PublicationValues) {
    if (sending.current) return;
    sending.current = true;
    setPending(true);
    setError("");
    try {
      const result = await saveListing(values, id);
      if (result.error) setError(result.error);
      if (result.id) setSaved({ id: result.id, active: !result.error });
    } catch { setError("La réponse du serveur a été interrompue. Vérifiez Mes annonces avant de réessayer."); }
    finally { sending.current = false; setPending(false); }
  }
  if (saved) return <section className="space-y-5 rounded-panel border border-border bg-white p-6">
    <h2 role="status" className="text-2xl font-semibold">{saved.active ? "Votre annonce est publiée" : "Brouillon enregistré"}</h2>
    {error && <p role="alert">{error}</p>}
    {id ? <Button asChild variant="outline"><Link href={"/my-listings/" + saved.id + "/photos"}>Gérer les photos</Link></Button> : <PhotoManager id={saved.id} />}
    <div className="flex flex-wrap gap-4">
      {saved.active && <Button asChild><Link href={"/listings/" + saved.id}>Voir la fiche</Link></Button>}
      <Button asChild variant="outline"><Link href="/my-listings">Mes annonces</Link></Button>
    </div>
  </section>;
  if (preview) return <section className="max-w-lg space-y-4">
    <h2 className="text-2xl font-semibold">Aperçu de votre annonce</h2>
    <ListingCard preview {...preview} intent={preview.listingType} monthlyBudget={Number(preview.monthlyBudget)}
      createdAt="" status="available" id="preview" />
    {error && <p role="alert">{error} <Link href="/my-listings" className="underline">Mes annonces</Link></p>}
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" disabled={pending} onClick={() => { setPreview(undefined); setError(""); }}>Revenir au formulaire</Button>
      <Button loading={pending} onClick={() => publish(preview)}>{id ? "Confirmer les modifications" : "Publier mon annonce"}</Button>
    </div>
  </section>;
  return <form noValidate onSubmit={handleSubmit(values => setPreview(values))} className="grid max-w-2xl gap-5 rounded-panel border border-border bg-white p-5 sm:p-8">
    <Select label="Votre annonce" {...register("listingType")}><option value="OFFER">Je propose un logement</option>
      <option value="LOOKING_FOR_ROOMMATE">Je cherche un colocataire</option></Select>
    <Input label="Titre" required maxLength={160} {...register("title")} error={errors.title?.message} />
    <Textarea label="Description" required maxLength={4000} {...register("description")} error={errors.description?.message} />
    <div className="grid gap-4 sm:grid-cols-2">
      <Input label="Ville" required {...register("city")} error={errors.city?.message} />
      <Input label="Quartier (facultatif)" {...register("neighborhood")} error={errors.neighborhood?.message} />
      <Input label="Budget mensuel (DH)" inputMode="decimal" required {...register("monthlyBudget")} error={errors.monthlyBudget?.message} />
      <Input label="Disponible dès le" type="date" required {...register("availableFrom")} error={errors.availableFrom?.message} />
    </div>
    <Button type="submit">Voir l’aperçu</Button>
  </form>;
}

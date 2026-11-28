"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { memberApi, friendlyError } from "@/lib/backend";
import { publicationSchema } from "./schemas/publication";
import type { StoredListing } from "./services/catalog";

function invalidate(id: string) {
  revalidatePath("/listings");
  revalidatePath("/my-listings");
  revalidatePath("/listings/" + id);
}

export async function saveListing(values: unknown, id?: string) {
  const result = publicationSchema.safeParse(values);
  if (!result.success) return { error: result.error.issues[0].message };
  if (id !== undefined && !z.uuid().safeParse(id).success) return { error: "Identifiant invalide." };
  try {
    const previous: StoredListing | undefined = id ? await (await memberApi("/listings/" + id)).json() : undefined;
    if (previous?.status === "CLOSED") return { error: "Cette annonce est clôturée." };
    const data = result.data;
    const payload = { ...data, neighborhood: data.neighborhood || null, monthlyBudget: Number(data.monthlyBudget),
      genderPreference: previous?.genderPreference ?? "ANY", petsAllowed: previous?.petsAllowed ?? false,
      lifestylePreferences: previous?.lifestylePreferences, lifestyle: previous?.lifestyle };
    const saved: StoredListing = await (await memberApi(id ? "/listings/" + id : "/listings", id ? "PUT" : "POST", payload)).json();
    if (saved.status === "DRAFT" || saved.status === "PAUSED") {
      try { await memberApi("/listings/" + saved.id + "/status", "PATCH", { status: "ACTIVE" }); }
      catch {
        invalidate(saved.id);
        return { id: saved.id, error: "Annonce enregistrée. Vérifiez son statut dans Mes annonces." };
      }
    }
    invalidate(saved.id);
    return { id: saved.id };
  } catch (error) { return { error: friendlyError(error) }; }
}

export async function withdrawListing(id: string) {
  if (!z.uuid().safeParse(id).success) return { error: "Identifiant invalide." };
  try {
    await memberApi("/listings/" + id + "/status", "PATCH", { status: "PAUSED" });
    invalidate(id);
    return { error: "" };
  } catch (error) { return { error: friendlyError(error) }; }
}

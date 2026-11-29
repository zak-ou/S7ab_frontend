"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { friendlyError, memberApi } from "@/lib/backend";
import { lifestyles, pets, profileTypes, smoking } from "./profile-data";

const place = z.string().trim().regex(/^\p{L}[\p{L}\p{M} .'’-]*$/u, "Saisissez un nom de ville valide.").max(100);
const budget = z.string().trim().regex(/^\d{1,10}(\.\d{1,2})?$/, "Indiquez un budget positif ou nul, avec deux décimales maximum.")
  .transform(Number);
const profile = z.object({ city: place, bio: z.string().trim().max(1000), profileType: z.enum(profileTypesKeys()) });
function profileTypesKeys() {
  return Object.keys(profileTypes) as (keyof typeof profileTypes)[];
}
const preferences = z.object({
  preferredCity: place,
  preferredNeighborhood: z.union([z.literal(""), z.string().trim().max(120).regex(/^\p{L}[\p{L}\p{M}\p{N} .'’-]*$/u, "Vérifiez le quartier.")]),
  budgetMin: budget, budgetMax: budget,
  desiredMoveInDate: z.union([z.literal(""), z.iso.date("Indiquez une date valide.")]),
  smokingPreference: z.enum(Object.keys(smoking) as (keyof typeof smoking)[]),
  petsPreference: z.enum(Object.keys(pets) as (keyof typeof pets)[]),
  lifestylePreference: z.enum(Object.keys(lifestyles) as (keyof typeof lifestyles)[]),
}).refine(data => data.budgetMin <= data.budgetMax, "Le budget minimum doit être inférieur ou égal au maximum.");

export async function saveProfile(existing: boolean, _previous: { error: string; success?: boolean }, form: FormData) {
  const result = profile.safeParse(Object.fromEntries(form));
  if (!result.success) return { error: result.error.issues[0].message };
  try {
    await memberApi("/users/me/profile", existing ? "PATCH" : "PUT", result.data);
    revalidatePath("/profile");
    revalidatePath("/users/[id]", "page");
    return { error: "", success: true };
  } catch (error) { return { error: friendlyError(error) }; }
}

export async function savePreferences(_previous: { error: string; success?: boolean }, form: FormData) {
  const result = preferences.safeParse(Object.fromEntries(form));
  if (!result.success) return { error: result.error.issues[0].message };
  try {
    const data = result.data;
    await memberApi("/users/me/preferences", "PUT", {
      ...data, desiredMoveInDate: data.desiredMoveInDate || null, preferredNeighborhood: data.preferredNeighborhood || null,
    });
    revalidatePath("/profile");
    revalidatePath("/dashboard");
    return { error: "", success: true };
  } catch (error) { return { error: friendlyError(error) }; }
}

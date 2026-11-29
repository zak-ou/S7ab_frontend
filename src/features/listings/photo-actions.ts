"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { api, BackendError, friendlyError, memberApi, sessionToken } from "@/lib/backend";
import type { ListingPhoto } from "./photos";

const uuid = z.uuid();
function update(id: string) {
  revalidatePath("/listings");
  revalidatePath("/listings/" + id);
  revalidatePath("/my-listings/" + id + "/photos");
}

export async function uploadPhoto(id: string, form: FormData): Promise<{ photo?: ListingPhoto; error?: string }> {
  if (!uuid.safeParse(id).success) return { error: "Annonce introuvable." };
  const file = form.get("file");
  if (!(file instanceof File) || !file.size || file.size > 5 * 1024 * 1024 || !/^image\/(jpeg|png)$/.test(file.type)) {
    return { error: "Choisissez une photo JPEG ou PNG de 5 Mio maximum." };
  }
  try {
    const token = await sessionToken();
    if (!token) throw new BackendError(401);
    const body = new FormData();
    body.set("file", file);
    const response = await api("/listings/" + id + "/images", { method: "POST", headers: { Authorization: "Bearer " + token }, body });
    const { id: photoId, displayOrder }: ListingPhoto = await response.json();
    update(id);
    return { photo: { id: photoId, displayOrder } };
  } catch (error) {
    if (error instanceof BackendError && (error.status === 413 || error.status === 415)) {
      return { error: "Le fichier doit être un JPEG ou PNG valide et respecter la taille autorisée." };
    }
    return { error: friendlyError(error) };
  }
}

export async function removePhoto(id: string, photo: string): Promise<{ error?: string }> {
  if (!uuid.safeParse(id).success || !uuid.safeParse(photo).success) return { error: "Photo introuvable." };
  try {
    await memberApi("/listings/" + id + "/images/" + photo, "DELETE");
    update(id);
    return {};
  } catch (error) { return { error: friendlyError(error) }; }
}

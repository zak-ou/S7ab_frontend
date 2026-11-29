"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { friendlyError, BackendError, memberApi } from "@/lib/backend";

const uuid = z.uuid();
const period = z.object({ startDate: z.iso.date(), endDate: z.iso.date() }).refine(data => data.startDate <= data.endDate);
function message(error: unknown) {
  return error instanceof BackendError && error.status === 409
    ? "Cette action est déjà enregistrée ou indisponible à cette étape." : friendlyError(error);
}

export async function propose(participantId: string, _state: string, form: FormData) {
  const parsed = period.safeParse(Object.fromEntries(form));
  if (!uuid.safeParse(participantId).success || !parsed.success) return "Indiquez une période valide.";
  try {
    await memberApi("/roommate-experiences", "POST", { participantId, ...parsed.data });
    revalidatePath("/experiences");
    return "Invitation envoyée. Retrouvez-la dans Mes colocations.";
  } catch (error) { return message(error); }
}

export async function advance(id: string, _state: string, form: FormData) {
  const action = form.get("decision");
  if (!uuid.safeParse(id).success || (action !== "confirm" && action !== "complete" && action !== "cancel")) return "Action invalide.";
  try {
    await memberApi("/roommate-experiences/" + id + "/" + action, "PATCH");
    revalidatePath("/experiences");
    return "Expérience mise à jour.";
  } catch (error) { return message(error); }
}

export async function writeReview(target: string, experienceId: string, _state: string, form: FormData) {
  const rating = z.coerce.number().int().min(1).max(5).safeParse(form.get("rating"));
  const comment = z.string().trim().max(2000).safeParse(form.get("comment"));
  if (!uuid.safeParse(target).success || !uuid.safeParse(experienceId).success || !rating.success || !comment.success) return "Vérifiez la note et le commentaire.";
  try {
    await memberApi("/users/" + target + "/reviews", "POST", { experienceId, rating: rating.data, comment: comment.data });
    revalidatePath("/experiences");
    revalidatePath("/admin/reviews");
    return "Avis envoyé à la modération.";
  } catch (error) { return message(error); }
}

export async function moderate(id: string, _state: string, form: FormData) {
  const status = form.get("decision");
  const reason = z.string().trim().min(10).max(500).safeParse(form.get("reason"));
  if (!uuid.safeParse(id).success || !reason.success || (status !== "PUBLISHED" && status !== "HIDDEN")) return "Indiquez un motif de 10 à 500 caractères.";
  try {
    await memberApi("/admin/reviews/" + id + "/moderate", "PATCH", { status, reason: reason.data });
    revalidatePath("/admin/reviews");
    revalidatePath("/users/[id]", "page");
    return "Décision enregistrée.";
  } catch (error) { return message(error); }
}

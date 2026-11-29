"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { api, BackendError, friendlyError, memberApi, sessionToken } from "@/lib/backend";
import { documentTypes } from "./model";

export async function submitDocument(_state: { error: string; success?: boolean }, form: FormData) {
  const type = form.get("documentType");
  const file = form.get("file");
  if (typeof type !== "string" || !Object.hasOwn(documentTypes, type) || !(file instanceof File) || !file.size) {
    return { error: "Choisissez un type et un fichier." };
  }
  if (file.size > 5 * 1024 * 1024) return { error: "Le fichier doit faire 5 Mio maximum." };
  try {
    const token = await sessionToken();
    if (!token) throw new BackendError(401);
    const body = new FormData();
    body.set("documentType", type);
    body.set("file", file);
    await api("/verifications/documents", { method: "POST", headers: { Authorization: "Bearer " + token }, body });
    revalidatePath("/profile/verification");
    revalidatePath("/admin/verifications");
    return { error: "", success: true };
  } catch (error) {
    if (error instanceof BackendError) {
      if (error.status === 409) return { error: "Une demande est déjà en attente ou ce justificatif a déjà été approuvé." };
      if (error.status === 413 || error.status === 415) return { error: "Choisissez un fichier JPEG ou PNG de 5 Mio maximum." };
    }
    return { error: friendlyError(error) };
  }
}

export async function reviewDocument(id: string, _state: { error: string }, form: FormData) {
  const decision = form.get("decision");
  if (!z.uuid().safeParse(id).success || (decision !== "approve" && decision !== "reject")) return { error: "Décision invalide." };
  const reason = z.string().trim().min(1).max(500).safeParse(form.get("reason"));
  if (decision === "reject" && !reason.success) return { error: "Indiquez un motif de refus de 1 à 500 caractères." };
  try {
    await memberApi("/admin/verifications/" + id + "/" + decision, "PATCH", decision === "reject" ? { reason: reason.data } : undefined);
    revalidatePath("/admin/verifications");
    revalidatePath("/profile/verification");
    revalidatePath("/users/[id]", "page");
    revalidatePath("/listings/[id]", "page");
    return { error: "" };
  } catch (error) { return { error: friendlyError(error) }; }
}

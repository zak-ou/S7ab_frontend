"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { BackendError, friendlyError, memberApi } from "@/lib/backend";
import type { Thread } from "./api-types";

export async function contact(id: string) {
  if (!z.uuid().safeParse(id).success) return { error: "Annonce introuvable." };
  let thread: Thread;
  try {
    thread = await (await memberApi("/conversations", "POST", { listingId: id })).json();
  } catch (error) {
    if (error instanceof BackendError && error.status === 401) redirect("/login?contact=" + id);
    return { error: error instanceof BackendError && error.status === 400
      ? "Vous ne pouvez pas ouvrir une conversation pour cette annonce." : friendlyError(error) };
  }
  revalidatePath("/messages");
  redirect("/messages/" + thread.id);
}

export async function send(id: string, _state: { error: string; sent?: string }, form: FormData) {
  const message = z.string().trim().min(1).max(4000).safeParse(form.get("content"));
  if (!z.uuid().safeParse(id).success || !message.success) return { error: "Écrivez un message de 1 à 4 000 caractères." };
  try {
    const response = await memberApi("/conversations/" + id + "/messages", "POST", { content: message.data });
    const sent: { id: string } = await response.json();
    revalidatePath("/messages");
    revalidatePath("/messages/" + id);
    return { error: "", sent: sent.id };
  } catch (error) { return { error: friendlyError(error) }; }
}

export async function markRead(id: string) {
  if (!z.uuid().safeParse(id).success) return;
  try {
    await memberApi("/conversations/" + id + "/read", "PATCH");
    revalidatePath("/messages");
  } catch { /* The unread count remains available on the next visit. */ }
}

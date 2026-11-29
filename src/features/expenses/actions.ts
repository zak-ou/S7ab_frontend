"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { BackendError, friendlyError, memberApi } from "@/lib/backend";
import { categories, type Household } from "./model";

type State = { error: string; success?: string };
const uuid = z.uuid();
const money = z.string().trim().regex(/^\d{1,10}(\.\d{1,2})?$/, "Indiquez un montant en DH avec deux décimales maximum.").transform(Number);
const positive = money.refine(n => n > 0, "Le montant doit être supérieur à zéro.");
const date = z.iso.date("Indiquez une date valide.");
const required = (max: number) => z.string().trim().min(1, "Renseignez ce champ.").max(max);

function failure(error: unknown): State {
  if (error instanceof BackendError && error.status === 409) {
    return { error: "L’opération est impossible. Vérifiez si le membre est déjà ajouté ou si le remboursement dépasse la dette envers ce membre." };
  }
  return { error: friendlyError(error) };
}

async function submit(id: string, endpoint: string, data: object, success: string): Promise<State> {
  try {
    await memberApi("/households/" + id + endpoint, "POST", data);
    revalidatePath("/expenses/" + id);
    return { error: "", success };
  } catch (error) { return failure(error); }
}

export async function createHousehold(_state: State, form: FormData): Promise<State> {
  const name = required(120).safeParse(form.get("name"));
  if (!name.success) return { error: name.error.issues[0].message };
  let item: Household;
  try { item = await (await memberApi("/households", "POST", { name: name.data })).json(); }
  catch (error) { return failure(error); }
  revalidatePath("/expenses");
  redirect("/expenses/" + item.id);
}

export async function addMember(id: string, _state: State, form: FormData): Promise<State> {
  const value = form.get("member");
  if (!uuid.safeParse(id).success || typeof value !== "string") return { error: "Identifiant invalide." };
  const user = uuid.safeParse(value.trim().split(/[?#]/, 1)[0].replace(/\/$/, "").split("/").at(-1));
  if (!user.success) return { error: "Collez le lien du profil public ou l’identifiant du membre." };
  return submit(id, "/members", { userId: user.data }, "Membre ajouté.");
}

export async function recordExpense(id: string, _state: State, form: FormData): Promise<State> {
  if (!uuid.safeParse(id).success) return { error: "Foyer introuvable." };
  const expense = z.object({ title: required(160), amount: positive, expenseDate: date });
  const category = form.get("category");
  if (typeof category !== "string" || !Object.hasOwn(categories, category)) return { error: "Choisissez une catégorie." };
  const data = expense.safeParse(Object.fromEntries(form));
  if (!data.success) return { error: data.error.issues[0].message };
  const splitType = form.get("splitType");
  if (splitType === "EQUAL") {
    const ids = z.array(uuid).min(1).max(100).safeParse(form.getAll("members"));
    if (!ids.success || new Set(ids.data).size !== ids.data.length) return { error: "Sélectionnez entre 1 et 100 membres distincts." };
    return submit(id, "/expenses", { ...data.data, category, splitType, memberIds: ids.data }, "Dépense enregistrée.");
  }
  if (splitType !== "CUSTOM") return { error: "Choisissez un mode de répartition." };
  const shares = [...form].filter(([key, value]) => key.startsWith("share:") && value !== "")
    .map(([key, amount]) => ({ memberId: key.slice(6), amount }));
  const parsed = z.array(z.object({ memberId: uuid, amount: money })).min(1).max(100).safeParse(shares);
  if (!parsed.success || new Set(parsed.data.map(share => share.memberId)).size !== parsed.data.length) {
    return { error: "Saisissez une part valide par membre concerné." };
  }
  if (parsed.data.reduce((sum, share) => sum + Math.round(share.amount * 100), 0) !== Math.round(data.data.amount * 100)) {
    return { error: "La somme des parts doit correspondre au montant de la dépense." };
  }
  return submit(id, "/expenses", { ...data.data, category, splitType, shares: parsed.data }, "Dépense enregistrée.");
}

export async function recordSettlement(id: string, _state: State, form: FormData): Promise<State> {
  if (!uuid.safeParse(id).success) return { error: "Foyer introuvable." };
  const data = z.object({ receiverId: uuid, amount: positive, settlementDate: date,
    description: z.string().trim().max(500),
  }).safeParse(Object.fromEntries(form));
  if (!data.success) return { error: "Vérifiez le destinataire, le montant et la date." };
  return submit(id, "/settlements", data.data, "Remboursement enregistré.");
}

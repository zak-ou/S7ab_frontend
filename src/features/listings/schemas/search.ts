import { z } from "zod";

export const budget = z.string().trim().refine(value => value === "" ||
  (/^\d+(\.\d{1,2})?$/.test(value) && Number.isSafeInteger(Math.round(Number(value) * 100))),
  "Saisissez un montant positif ou nul avec deux décimales maximum.");
export const availability = z.union([z.literal(""), z.iso.date()], { error: "Saisissez une date valide." });
export const intent = z.enum(["", "OFFER", "LOOKING_FOR_ROOMMATE"], { error: "Choisissez un type proposé." });
export function isInvertedBudget(min?: number, max?: number) {
  return min !== undefined && max !== undefined && min > max;
}
export const searchSchema = z.object({
  city: z.string().trim(), minBudget: budget, maxBudget: budget, availableFrom: availability, listingType: intent,
}).refine(data => !isInvertedBudget(data.minBudget ? Number(data.minBudget) : undefined, data.maxBudget ? Number(data.maxBudget) : undefined),
  { path: ["maxBudget"], message: "Le maximum doit être supérieur ou égal au minimum." });
export type SearchValues = z.infer<typeof searchSchema>;

import { z } from "zod";

export const budget = z.string().trim().refine(value => value === "" ||
  (/^\d+(\.\d{1,2})?$/.test(value) && Number.isSafeInteger(Math.round(Number(value) * 100))),
  "Saisissez un montant positif ou nul avec deux décimales maximum.");
export const availability = z.union([z.literal(""), z.iso.date()], { error: "Saisissez une date valide." });
export const intent = z.enum(["", "OFFER", "LOOKING_FOR_ROOMMATE"], { error: "Choisissez un type proposé." });
export function isInvertedBudget(min?: number, max?: number) {
  return min !== undefined && max !== undefined && min > max;
}
const baseSearch = z.object({
  city: z.string().trim(), minBudget: budget, maxBudget: budget, availableFrom: availability, listingType: intent,
});
function validRange(data: z.infer<typeof baseSearch>) {
  return !isInvertedBudget(data.minBudget ? Number(data.minBudget) : undefined, data.maxBudget ? Number(data.maxBudget) : undefined);
}
const rangeError = { path: ["maxBudget"], message: "Le maximum doit être supérieur ou égal au minimum." };
export const searchSchema = baseSearch.refine(validRange, rangeError);
export type SearchValues = z.infer<typeof searchSchema>;

export const advancedSearchSchema = baseSearch.extend({
  neighborhood: z.string().trim(),
  genderPreference: z.enum(["", "ANY", "WOMEN", "MEN"], { error: "Choisissez une préférence proposée." }),
  petsAllowed: z.enum(["", "true", "false"], { error: "Choisissez une option pour les animaux." }),
}).refine(validRange, rangeError);
export type AdvancedFilters = z.infer<typeof advancedSearchSchema>;

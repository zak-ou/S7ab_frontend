import { z } from "zod";

const district = /^[\p{L}][\p{L}\p{M}\p{N} .'’-]*$/u;
const city = z.string().trim().min(1, "Indiquez la ville.").regex(district, "Saisissez un nom de lieu valide.");
export const publicationSchema = z.object({
  title: z.string().trim().min(1, "Indiquez un titre.").max(160),
  description: z.string().trim().min(1, "Décrivez votre annonce.").max(4000),
  listingType: z.enum(["OFFER", "LOOKING_FOR_ROOMMATE"]),
  city: city.max(100), neighborhood: z.union([z.literal(""), city.max(120)]),
  monthlyBudget: z.string().trim().regex(/^\d{1,10}(\.\d{1,2})?$/, "Indiquez un montant en DH avec deux décimales maximum.")
    .refine(value => Number(value) > 0, "Le budget doit être supérieur à zéro."),
  availableFrom: z.iso.date("Indiquez une date valide."),
});
export type PublicationValues = z.infer<typeof publicationSchema>;

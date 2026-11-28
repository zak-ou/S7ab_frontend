import { z } from "zod";

const required = z.string().trim().min(1, "Ce champ est obligatoire.");
const email = required.pipe(z.email("Saisissez une adresse e-mail valide."));
export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Saisissez votre mot de passe."),
});
export const registerSchema = loginSchema.extend({
  firstName: required,
  lastName: required,
  phone: required.regex(/^\+?[\d\s().-]+$/, "Saisissez un numéro de téléphone valide.")
    .refine(value => /^\d{8,15}$/.test(value.replace(/\D/g, "")), "Le numéro doit contenir entre 8 et 15 chiffres."),
  password: z.string().min(8, "Utilisez au moins 8 caractères."),
  confirmation: z.string().min(1, "Confirmez votre mot de passe."),
  profile: z.enum(["student", "intern", "professional"], { error: "Choisissez un type de profil." }),
}).refine(data => data.password === data.confirmation, {
  path: ["confirmation"], message: "Les mots de passe doivent être identiques.",
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;

import { z } from "zod";

const required = z.string().trim().min(1, "Ce champ est obligatoire.");
const email = required.pipe(z.email("Saisissez une adresse e-mail valide."));
export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Saisissez votre mot de passe."),
});
const registrationFields = loginSchema.extend({
  firstName: required,
  lastName: required,
  phone: required.regex(/^\+?[\d\s().-]+$/, "Saisissez un numéro de téléphone valide.")
    .refine(value => /^\d{8,15}$/.test(value.replace(/\D/g, "")), "Le numéro doit contenir entre 8 et 15 chiffres."),
  password: z.string().min(8, "Utilisez au moins 8 caractères."),
  confirmation: z.string().min(1, "Confirmez votre mot de passe."),
  profile: z.enum(["student", "intern", "professional"], { error: "Choisissez un type de profil." }),
});
const confirmPassword = (data: { password: string; confirmation: string }) => data.password === data.confirmation;
const confirmationError = {
  path: ["confirmation"], message: "Les mots de passe doivent être identiques.",
};
export const registerSchema = registrationFields.refine(confirmPassword, confirmationError);
export const accountSchema = registrationFields.omit({ profile: true }).extend({
  password: z.string().min(12, "Utilisez au moins 12 caractères.").refine(v => new TextEncoder().encode(v).length <= 72, "Le mot de passe dépasse 72 octets."),
}).refine(confirmPassword, confirmationError);

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;

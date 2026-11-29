"use server";

import { BackendError, memberApi } from "@/lib/backend";
import { preferenceKeys, type NotificationPreferences } from "./preferences";

export async function saveNotificationPreferences(_state: { error: string; saved?: boolean }, form: FormData) {
  const values = Object.fromEntries(preferenceKeys.map(key => [key, form.get(key) === "on"])) as NotificationPreferences;
  try {
    await memberApi("/notification-preferences", "PUT", values);
    return { error: "", saved: true };
  } catch (error) {
    return { error: error instanceof BackendError && error.status === 401
      ? "Votre session a expiré. Reconnectez-vous pour enregistrer vos préférences."
      : "L’enregistrement a échoué. Vos modifications peuvent être réessayées." };
  }
}

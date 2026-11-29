export const notificationCategories = {
  messagesEnabled: ["Messages", "Nouveaux messages dans vos conversations privées."],
  visitsEnabled: ["Demandes de visite", "Mises à jour des demandes de visite."],
  verificationEnabled: ["Vérification du profil", "Décisions concernant vos justificatifs."],
  reviewsEnabled: ["Avis", "Avis publiés sur votre profil."],
  expensesEnabled: ["Dépenses et remboursements", "Dépenses qui vous concernent et remboursements reçus."],
  favoritesEnabled: ["Favoris", "Ajout de votre annonce aux favoris d’un membre."],
} as const;

export type NotificationPreferences = Record<keyof typeof notificationCategories, boolean>;
export const preferenceKeys = Object.keys(notificationCategories) as (keyof NotificationPreferences)[];

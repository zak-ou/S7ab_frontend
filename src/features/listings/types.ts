import type { ImageSource } from "@/types/images";

export const listingTypeLabels = {
  room: "Chambre",
  shared_room: "Chambre partagée",
  apartment: "Appartement",
} as const;

export const listingIntentLabels = {
  OFFER: "Offre de logement",
  LOOKING_FOR_ROOMMATE: "Recherche de colocataire",
} as const;

export type ListingIntent = keyof typeof listingIntentLabels;

export const listingStatusLabels = {
  available: "Disponible",
  reserved: "Réservée",
  unavailable: "Indisponible",
} as const;

export type ListingType = keyof typeof listingTypeLabels;
export type ListingStatus = keyof typeof listingStatusLabels;

export const genderLabels = { ANY: "Sans préférence", WOMEN: "Femmes", MEN: "Hommes" } as const;

export interface Listing {
  ownerId?: string;
  createdAt: string;
  genderPreference?: keyof typeof genderLabels;
  petsAllowed?: boolean;
  id: string;
  title: string;
  city: string;
  neighborhood?: string;
  availableFrom: string;
  monthlyBudget: number;
  description: string;
  type?: ListingType;
  intent: ListingIntent;
  status: ListingStatus;
  image?: ImageSource;
  gallery?: ImageSource[];
  initialFavorite?: boolean;
}

import "server-only";
import { api, memberApi } from "@/lib/backend";
import { listingPhoto, type ListingPhoto } from "../photos";
import type { Listing, ListingIntent } from "../types";

export interface StoredListing {
  id: string; ownerId: string; title: string; description: string; listingType: ListingIntent;
  city: string; neighborhood: string | null; monthlyBudget: number; availableFrom: string;
  createdAt: string; status: "DRAFT" | "ACTIVE" | "PAUSED" | "CLOSED";
  petsAllowed: boolean; genderPreference: "ANY" | "WOMAN" | "MAN" | "NON_BINARY" | "OTHER";
  images?: ListingPhoto[];
  lifestyle: string | null; lifestylePreferences: string | null;
}
interface ApiPage { items: StoredListing[]; totalPages: number }

export function asListing(item: StoredListing): Listing {
  const gallery = (item.images ?? []).toSorted((a, b) => a.displayOrder - b.displayOrder)
    .map((photo, index) => listingPhoto(item.id, photo, `Photo ${index + 1} · ${item.title}`));
  return { id: item.id, image: gallery[0], gallery, ownerId: item.ownerId, title: item.title, description: item.description, intent: item.listingType,
    city: item.city, neighborhood: item.neighborhood ?? undefined, monthlyBudget: item.monthlyBudget,
    availableFrom: item.availableFrom, createdAt: item.createdAt, petsAllowed: item.petsAllowed,
    genderPreference: item.genderPreference === "ANY" ? "ANY" : item.genderPreference === "WOMAN" ? "WOMEN" :
      item.genderPreference === "MAN" ? "MEN" : undefined,
    status: item.status === "ACTIVE" ? "available" : "unavailable" };
}

export async function catalog(owned: boolean, filters = new URLSearchParams()) {
  const items: StoredListing[] = [];
  const endpoint = owned ? "/users/me/listings" : "/listings";
  const request = owned ? memberApi : api;
  const query = new URLSearchParams(filters);
  query.set("size", "100");
  for (let page = 0; ; page++) {
    query.set("page", String(page));
    const response = await request(endpoint + "?" + query);
    const data: ApiPage = await response.json();
    items.push(...data.items);
    if (page + 1 >= data.totalPages) return items;
  }
}

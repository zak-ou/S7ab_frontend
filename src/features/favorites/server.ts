import "server-only";

import { BackendError, memberApi, sessionToken } from "@/lib/backend";
import type { Listing } from "@/features/listings/types";

export const favoritesPath = "/users/me/favorites";
export interface FavoritePage {
  items: { listingId: string; title: string }[];
  totalPages: number;
}

export async function markFavorites(listings: readonly Listing[]): Promise<Listing[]> {
  const ids = listings.filter(item => item.ownerId).map(item => item.id);
  if (!ids.length || !await sessionToken()) return [...listings];
  const query = new URLSearchParams();
  ids.forEach(id => query.append("ids", id));
  try {
    const response = await memberApi(favoritesPath + "/status?" + query);
    const selected = new Set<string>(await response.json());
    return listings.map(item => ({ ...item, initialFavorite: selected.has(item.id) }));
  } catch (error) {
    if (error instanceof BackendError && error.status === 401) return [...listings];
    throw error;
  }
}

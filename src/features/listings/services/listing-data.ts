import "server-only";
import { api, BackendError } from "@/lib/backend";
import { apiBaseUrl } from "@/lib/api-config";
import { demoListings } from "../demo-listings";
import type { Listing } from "../types";
import type { ListingSearch } from "../search-query";
import { searchLocalListings, type ListingPage } from "./search-listings";
import { asListing, catalog, type StoredListing } from "./catalog";

export async function getListings(search: ListingSearch): Promise<ListingPage> {
  const query = new URLSearchParams();
  const { minBudget, maxBudget, listingType, availableFrom } = search.filters;
  for (const [key, value] of Object.entries({ minBudget, maxBudget, listingType, availableFrom })) {
    if (value) query.set(key, value);
  }
  const remote = apiBaseUrl ? await catalog(false, query) : [];
  return searchLocalListings([...demoListings, ...remote.map(asListing)], search);
}

export async function getListingById(id: string): Promise<Listing | undefined> {
  const demo = demoListings.find(listing => listing.id === id && listing.status !== "unavailable");
  if (demo || !apiBaseUrl || !/^[a-f\d-]{36}$/i.test(id)) return demo;
  try {
    const response = await api("/listings/" + id);
    return asListing(await response.json() as StoredListing);
  } catch (error) {
    if (error instanceof BackendError && [400, 404].includes(error.status)) return undefined;
    throw error;
  }
}

import "server-only";
import { demoListings } from "../demo-listings";
import type { Listing } from "../types";
import type { ListingFilters } from "@/features/search/listing-filters";

export async function getListings(filters: ListingFilters): Promise<readonly Listing[]> {
  const city = filters.city.toLocaleLowerCase("fr");

  return demoListings.filter((listing) =>
    listing.status !== "unavailable" &&
    (!filters.availableFrom || listing.availableFrom <= filters.availableFrom) &&
    listing.city.toLocaleLowerCase("fr").includes(city) &&
    (filters.minBudget === undefined || listing.monthlyBudget >= filters.minBudget) &&
    (filters.maxBudget === undefined || listing.monthlyBudget <= filters.maxBudget) &&
    (filters.type === undefined || listing.intent === filters.type),
  );
}

export async function getListingById(id: string): Promise<Listing | undefined> {
  return demoListings.find((listing) => listing.id === id && listing.status !== "unavailable");
}

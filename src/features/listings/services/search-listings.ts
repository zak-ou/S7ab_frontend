import type { Listing } from "../types";
import type { ListingSearch } from "../search-query";

export interface ListingPage {
  content: readonly Listing[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function searchLocalListings(source: readonly Listing[], { filters, sort, page, size }: ListingSearch): ListingPage {
  const city = normalize(filters.city);
  const neighborhood = normalize(filters.neighborhood);
  const matches = source.filter(item =>
    item.status !== "unavailable" && normalize(item.city).includes(city) &&
    normalize(item.neighborhood ?? "").includes(neighborhood) &&
    (!filters.minBudget || item.monthlyBudget >= Number(filters.minBudget)) &&
    (!filters.maxBudget || item.monthlyBudget <= Number(filters.maxBudget)) &&
    (!filters.listingType || item.intent === filters.listingType) &&
    (!filters.availableFrom || item.availableFrom <= filters.availableFrom) &&
    (!filters.genderPreference || item.genderPreference === filters.genderPreference) &&
    (!filters.petsAllowed || item.petsAllowed === (filters.petsAllowed === "true"))
  );
  matches.sort((a, b) => {
    let order: number;
    switch (sort) {
      case "monthlyBudget,asc": order = a.monthlyBudget - b.monthlyBudget; break;
      case "monthlyBudget,desc": order = b.monthlyBudget - a.monthlyBudget; break;
      case "availableFrom,asc": order = a.availableFrom.localeCompare(b.availableFrom); break;
      default: order = b.createdAt.localeCompare(a.createdAt);
    }
    return order || a.id.localeCompare(b.id);
  });
  const totalPages = Math.ceil(matches.length / size);
  const number = Math.min(page, Math.max(0, totalPages - 1));
  return { content: matches.slice(number * size, (number + 1) * size), size, number, totalPages, totalElements: matches.length };
}

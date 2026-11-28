import type { SearchValues } from "@/features/listings/schemas/search";
import { listingHref } from "@/features/search/listing-url";

export function homeSearchHref(values: SearchValues) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value !== "") query.set(key, value);
  }
  return listingHref("/listings", query);
}

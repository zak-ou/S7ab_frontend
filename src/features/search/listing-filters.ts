import { budget, availability, intent } from "@/features/listings/schemas/search";
export { isInvertedBudget } from "@/features/listings/schemas/search";
import type { ListingIntent } from "@/features/listings/types";

export interface ListingFilters {
  city: string;
  availableFrom?: string;
  minBudget?: number;
  maxBudget?: number;
  type?: ListingIntent;
}

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parseBudget(value?: string) {
  const result = budget.safeParse(value);
  return result.success && result.data ? Number(result.data) : undefined;
}

export function readListingFilters(params: Record<string, string | string[] | undefined>): ListingFilters {
  const type = intent.safeParse(first(params.listingType ?? params.type));
  const date = availability.safeParse(first(params.availableFrom));
  return {
    availableFrom: date.success && date.data || undefined,
    city: first(params.city)?.trim() ?? "",
    minBudget: parseBudget(first(params.minBudget)),
    maxBudget: parseBudget(first(params.maxBudget)),
    type: type.success && type.data || undefined,
  };
}

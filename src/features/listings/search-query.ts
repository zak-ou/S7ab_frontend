import { advancedSearchSchema, type AdvancedFilters } from "./schemas/search";

export const sortLabels = {
  "createdAt,desc": "Plus récentes",
  "monthlyBudget,asc": "Prix croissant",
  "monthlyBudget,desc": "Prix décroissant",
  "availableFrom,asc": "Disponibilité la plus proche",
} as const;
export type ListingSort = keyof typeof sortLabels;
export const pageSizes = [2, 6, 12, 24] as const;
export const emptyFilters: AdvancedFilters = {
  city: "", neighborhood: "", minBudget: "", maxBudget: "", availableFrom: "",
  listingType: "", genderPreference: "", petsAllowed: "",
};
export type ListingSearch = { filters: AdvancedFilters; sort: ListingSort; page: number; size: number };

export function readSearch(query: URLSearchParams) {
  const raw = Object.fromEntries(Object.keys(emptyFilters).map(key => [
    key, (key === "listingType" ? query.get("type") ?? query.get(key) : query.get(key)) ?? "",
  ]));
  const fields = advancedSearchSchema.shape;
  const draft = {
    city: raw.city.trim(), neighborhood: raw.neighborhood.trim(),
    minBudget: raw.minBudget, maxBudget: raw.maxBudget, availableFrom: raw.availableFrom,
    listingType: fields.listingType.safeParse(raw.listingType).data ?? "",
    petsAllowed: fields.petsAllowed.safeParse(raw.petsAllowed).data ?? "",
    genderPreference: fields.genderPreference.safeParse(raw.genderPreference).data ?? "",
  };
  const parsed = advancedSearchSchema.safeParse(raw);
  const page = Number(query.get("page"));
  const size = pageSizes.find(value => String(value) === query.get("size")) ?? 12;
  const sort = query.get("sort") ?? "";
  const params: ListingSearch = {
    filters: parsed.success ? parsed.data : draft,
    page: /^\d+$/.test(query.get("page") ?? "") && Number.isSafeInteger(page) ? page : 0,
    size, sort: Object.hasOwn(sortLabels, sort) ? sort as ListingSort : "createdAt,desc",
  };
  return { params, error: parsed.success ? undefined : parsed.error.issues[0].message };
}

export function updateSearch(current: URLSearchParams, changes: Partial<ListingSearch>) {
  const next = new URLSearchParams(current);
  if (changes.filters) {
    next.delete("listingType");
    for (const [key, value] of Object.entries(changes.filters)) {
      const param = key === "listingType" ? "type" : key;
      if (value) next.set(param, value);
      else next.delete(param);
    }
  }
  if (changes.size !== undefined) next.set("size", String(changes.size));
  if (changes.sort) next.set("sort", changes.sort);
  next.set("page", String(changes.page ?? 0));
  return next;
}

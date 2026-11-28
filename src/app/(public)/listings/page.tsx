import { queryFromPage } from "@/features/search/listing-url";
import { ErrorState } from "@/components/ui/ErrorState";
import { ListingList } from "@/features/listings/components/ListingList";
import { getListings } from "@/features/listings/services/listing-data";
import { ListingFilterPanel } from "@/features/search/components/ListingFilterPanel";
import { isInvertedBudget, readListingFilters } from "@/features/search/listing-filters";

export default async function ListingsPage({ searchParams }: PageProps<"/listings">) {
  const params = await searchParams;
  const filters = readListingFilters(params);
  const invalidRange = isInvertedBudget(filters.minBudget, filters.maxBudget);
  const listings = invalidRange ? [] : await getListings(filters);

  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Annonces de colocation</h1>
      <p className="mb-8 mt-4 text-stone-700">
        Ces annonces sont des exemples temporaires issus de données locales.
      </p>
      <ListingFilterPanel filters={filters} />
      {invalidRange ? (
        <ErrorState title="Budget invalide" description="Le maximum doit être supérieur ou égal au minimum." />
      ) : <ListingList query={queryFromPage(params).toString()} listings={listings} />}
    </>
  );
}

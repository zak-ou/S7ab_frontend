import { markFavorites } from "@/features/favorites/server";
import { redirect } from "next/navigation";
import { ErrorState } from "@/components/ui/ErrorState";
import { ListingFilterPanel } from "@/features/listings/components/ListingFilterPanel";
import { ListingGrid } from "@/features/listings/components/ListingGrid";
import { ListingPagination } from "@/features/listings/components/ListingPagination";
import { readSearch, updateSearch } from "@/features/listings/search-query";
import { getListings } from "@/features/listings/services/listing-data";
import { listingHref, queryFromPage } from "@/features/search/listing-url";

export default async function ListingsPage({ searchParams }: PageProps<"/listings">) {
  const query = queryFromPage(await searchParams);
  const { params, error } = readSearch(query);
  const result = error ? undefined : await getListings(params);
  if (result && result.number !== params.page) {
    redirect(listingHref("/listings", updateSearch(query, { page: result.number })));
  }

  const listings = result ? await markFavorites(result.content) : [];
  return <>
    <h1 className="text-4xl font-bold tracking-tight">Annonces de colocation</h1>
    <p className="mt-3 text-stone-700">Les annonces de démonstration portent le badge « Exemple fictif ».</p>
    <ListingFilterPanel search={params} invalid={Boolean(error)} />
    {error && <ErrorState title="Critères invalides" description={error} />}
    {result && <section aria-labelledby="listing-count">
      <h2 id="listing-count" className="mb-4 text-xl font-semibold">{result.totalElements} annonce{result.totalElements > 1 ? "s" : ""}</h2>
      <ListingGrid listings={listings} query={query.toString()} />
      <ListingPagination result={result} query={query.toString()} />
    </section>}
  </>;
}

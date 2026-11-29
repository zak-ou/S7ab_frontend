import Link from "next/link";
import { redirect } from "next/navigation";
import { BackendError, memberApi } from "@/lib/backend";
import { EmptyState } from "@/components/ui/EmptyState";
import { Card } from "@/components/ui/Card";
import { ListingCard } from "@/features/listings/components/ListingCard";
import { getListingById } from "@/features/listings/services/listing-data";
import { FavoriteButton } from "@/features/favorites/components/FavoriteButton";
import { FavoritesProvider } from "@/features/favorites/components/FavoritesProvider";
import { favoritesPath, type FavoritePage } from "@/features/favorites/server";

export default async function Page({ searchParams }: PageProps<"/favorites">) {
  const raw = (await searchParams).page;
  const page = typeof raw === "string" && /^\d{1,6}$/.test(raw) ? Number(raw) : 0;
  const response = await memberApi(favoritesPath + "?size=6&page=" + page).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login?returnTo=%2Ffavorites");
    throw error;
  });
  const result: FavoritePage = await response.json();
  if (page && page >= result.totalPages) redirect("/favorites");
  const items = await Promise.all(result.items.map(async item => ({ ...item, listing: await getListingById(item.listingId) })));
  return <section className="space-y-5">
    <h1 className="text-3xl font-bold">Mes favoris</h1>
    {!items.length && <EmptyState title="Aucun favori enregistré" action={<Link href="/listings" className="text-primary underline">Explorer les annonces</Link>} />}
    <FavoritesProvider>
      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map(item => <li className="min-w-0" key={item.listingId}>
          {item.listing ? <ListingCard {...item.listing} initialFavorite /> :
            <Card className="space-y-3 p-5">
              <h2 className="break-words text-xl font-semibold">{item.title}</h2>
              <p>Annonce indisponible</p>
              <FavoriteButton listingId={item.listingId} listingTitle={item.title} initialFavorite />
            </Card>}
        </li>)}
      </ul>
    </FavoritesProvider>
    {result.totalPages > 1 && <nav aria-label="Pages des favoris" className="flex gap-4">
      {page > 0 && <Link className="underline" href={"?page=" + (page - 1)}>Précédente</Link>}
      {page + 1 < result.totalPages && <Link className="underline" href={"?page=" + (page + 1)}>Suivante</Link>}
    </nav>}
  </section>;
}

import { markFavorites } from "@/features/favorites/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { BackendError } from "@/lib/backend";
import { ListingCard } from "@/features/listings/components/ListingCard";
import { MatchReasons } from "@/features/listings/components/MatchReasons";
import { getRecommendations } from "@/features/listings/services/recommendations";
import { FavoritesProvider } from "@/features/favorites/components/FavoritesProvider";
import { sessionLink } from "@/features/auth/destination";

export default async function Page({ searchParams }: PageProps<"/dashboard">) {
  const raw = (await searchParams).page;
  const page = typeof raw === "string" && /^\d{1,6}$/.test(raw) ? Number(raw) : 0;
  const result = await getRecommendations(page).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect(sessionLink("/login", "/dashboard?page=" + page));
    throw error;
  });
  if (page > 0 && (!result || page >= result.totalPages)) redirect("/dashboard");
  const items = result?.items.flatMap(item => item.listing ? [{ ...item, listing: item.listing }] : []) ?? [];
  const favorites = new Map((await markFavorites(items.map(item => item.listing))).map(item => [item.id, item.initialFavorite]));
  return <section className="space-y-6">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold">Pour vous</h1>
        <p className="mt-2 text-stone-700">Les annonces les plus compatibles avec vos préférences apparaissent en premier.</p>
      </div>
      <Button asChild variant="outline"><Link href="/profile#preferences">Modifier mes préférences</Link></Button>
    </div>
    {!items.length && <EmptyState
      title={result ? "Aucune annonce recommandée pour le moment" : "Renseignez vos préférences de colocation"}
      description={result ? "Vérifiez la ville et le budget maximum, ou explorez toutes les annonces." :
        "Indiquez votre ville de recherche et votre budget. Une date d’entrée, un quartier et un mode de vie affinent le classement."}
      action={result ? <Link className="text-primary underline" href="/listings">Explorer les annonces</Link> : undefined} />}
    {!!items.length && <FavoritesProvider>
      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map(item => <li key={item.listing.id} className="flex min-w-0 flex-col gap-3">
          <MatchReasons score={item.score} criteria={item.criteria} />
          <div className="flex-1"><ListingCard {...item.listing} initialFavorite={favorites.get(item.listing.id)} /></div>
        </li>)}
      </ul>
    </FavoritesProvider>}
    {!!result && result.totalPages > 1 && <nav aria-label="Pages des recommandations" className="flex flex-wrap items-center gap-4">
      {page > 0 && <Link className="text-primary underline" href={"?page=" + (page - 1)}>Précédente</Link>}
      <span>Page {page + 1} sur {result.totalPages}</span>
      {page + 1 < result.totalPages && <Link className="text-primary underline" href={"?page=" + (page + 1)}>Suivante</Link>}
    </nav>}
    <Link href="/my-listings" className="inline-block text-primary underline">Voir mes annonces</Link>
  </section>;
}

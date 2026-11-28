import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Listing } from "../types";
import { ListingCard } from "./ListingCard";

const grid = "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3";

export function ListingGrid({ listings, query = "", loading = false }: {
  listings: readonly Listing[];
  query?: string;
  loading?: boolean;
}) {
  if (loading) return <div role="status"><span className="sr-only">Chargement des annonces…</span>
    <div aria-hidden="true" className={grid}>{[0, 1, 2].map(key => (
      <Card key={key} className="overflow-hidden motion-safe:animate-pulse">
        <div className="aspect-video bg-muted" />
        <div className="space-y-3 p-5"><div className="h-5 w-3/4 rounded bg-muted" /><div className="h-4 w-1/2 rounded bg-muted" /></div>
      </Card>
    ))}</div></div>;
  if (!listings.length) return <EmptyState title="Aucune annonce disponible pour le moment." description="Aucun résultat pour cette recherche. Essayez de retirer un critère ou de modifier votre budget." />;
  return <ul role="list" className={grid}>
    {listings.map(listing => <li key={listing.id} className="min-w-0"><ListingCard {...listing} query={query} /></li>)}
  </ul>;
}

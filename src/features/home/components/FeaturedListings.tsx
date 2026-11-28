import { FavoritesProvider } from "@/features/favorites/components/FavoritesProvider";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ListingGrid } from "@/features/listings/components/ListingGrid";
import { featuredListings } from "../home-data";

export function FeaturedListings() {
  return <section aria-labelledby="featured-title" className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><p className="text-sm font-semibold text-primary">Exemples fictifs</p>
        <h2 id="featured-title" className="mt-1 text-3xl font-bold tracking-tight">Des annonces pour vous inspirer</h2>
        <p className="mt-2 text-stone-700">Découvrez trois exemples de chambres à partager au Maroc.</p></div>
      <Button asChild variant="outline"><Link href="/listings">Toutes les annonces</Link></Button>
    </div>
    <FavoritesProvider><ListingGrid listings={featuredListings} /></FavoritesProvider>
  </section>;
}

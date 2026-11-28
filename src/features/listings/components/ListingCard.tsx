import { formatDate } from "@/lib/format";
import { listingHref } from "@/features/search/listing-url";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { FavoriteButton } from "@/features/favorites/components/FavoriteButton";
import { listingIntentLabels, listingTypeLabels, type Listing } from "../types";
import { ListingImage } from "./ListingImage";
import { ListingPrice } from "./ListingPrice";
import { ListingStatusBadge } from "./ListingStatusBadge";

export function ListingCard({
  query = "", preview = false,
  id,
  title,
  city,
  neighborhood,
  monthlyBudget,
  availableFrom,
  description,
  image,
  type,
  intent,
  status,
  initialFavorite,
}: Listing & { query?: string; preview?: boolean }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <ListingImage image={image} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap gap-2">
          <Badge>{listingIntentLabels[intent]}</Badge>
          {/^\d+$/.test(id) && <Badge>Exemple fictif</Badge>}
          {type && <Badge>{listingTypeLabels[type]}</Badge>}
          <ListingStatusBadge status={status} />
        </div>
        <h2 className="break-words text-xl font-semibold leading-tight">
          {preview ? title : <Link href={listingHref(`/listings/${encodeURIComponent(id)}`, new URLSearchParams(query))} className="hover:text-emerald-800 hover:underline">
            {title}
          </Link>}
        </h2>
        <p className="text-sm font-medium text-stone-700">{neighborhood ? `${city} · ${neighborhood}` : city}</p>
        <p className="text-sm leading-relaxed text-stone-700">{description}</p>
        <p className="text-sm">Disponible dès le <time dateTime={availableFrom}>{formatDate(new Date(availableFrom))}</time></p>
        <footer className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
          <ListingPrice monthlyBudget={monthlyBudget} />
          {!preview && <FavoriteButton listingId={id} listingTitle={title} initialFavorite={initialFavorite} />}
        </footer>
      </div>
    </Card>
  );
}


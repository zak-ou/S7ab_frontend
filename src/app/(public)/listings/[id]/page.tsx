import { markFavorites } from "@/features/favorites/server";
import { hasVerifiedDocument } from "@/features/verification/server";
import { ContactButton } from "@/features/messaging/components/MessageForms";
import { listingHref, queryFromPage } from "@/features/search/listing-url";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { FavoriteButton } from "@/features/favorites/components/FavoriteButton";
import { ListingImage } from "@/features/listings/components/ListingImage";
import { ListingPrice } from "@/features/listings/components/ListingPrice";
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge";
import { getListingById } from "@/features/listings/services/listing-data";
import { listingIntentLabels, listingTypeLabels } from "@/features/listings/types";

export default async function ListingDetailPage({ params, searchParams }: PageProps<"/listings/[id]">) {
  const { id } = await params;
  const listing = await getListingById(id);
  if (!listing) notFound();
  const [favorite] = await markFavorites([listing]);
  const verified = listing.ownerId && await hasVerifiedDocument(listing.ownerId);

  return (
    <div className="max-w-3xl">
      <Link href={listingHref("/listings", queryFromPage(await searchParams))} className="mb-6 inline-block font-medium text-emerald-800 underline">
        Retour aux annonces
      </Link>
      <Card className="overflow-hidden">
        <ListingImage image={listing.image} />
        {listing.gallery && listing.gallery.length > 1 && <ul aria-label="Autres photos du logement" className="grid grid-cols-2 gap-2 p-2 sm:grid-cols-3">
          {listing.gallery.slice(1).map(image => <li className="overflow-hidden rounded-control" key={image.src}><ListingImage image={image} /></li>)}
        </ul>}
        <div className="space-y-4 p-5 sm:p-8">
          <p className="text-sm text-stone-700">{ /^\d+$/.test(id) ? "Annonce de démonstration" : "Annonce publiée" }</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{listing.title}</h1>
          <p className="font-medium text-stone-700">
            {listing.city}{listing.neighborhood && ` · ${listing.neighborhood}`}
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge>{listingIntentLabels[listing.intent]}</Badge>
            {listing.type && <Badge>{listingTypeLabels[listing.type]}</Badge>}
            <ListingStatusBadge status={listing.status} />
            {verified && <Badge tone="accent">Profil vérifié</Badge>}
          </div>
          <p className="leading-relaxed text-stone-700">{listing.description}</p>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
            <p>Disponible à partir du {listing.availableFrom}</p>
            <ListingPrice monthlyBudget={listing.monthlyBudget} />
            {!/^\d+$/.test(id) && <ContactButton id={id} />}
            {listing.ownerId && <Link className="text-primary underline" href={"/users/" + listing.ownerId}>Voir le profil du propriétaire</Link>}
            <FavoriteButton
              listingId={listing.id}
              listingTitle={listing.title}
              initialFavorite={favorite.initialFavorite}
            />
          </div>
        </div>
      </Card>
    </div>
  );
}

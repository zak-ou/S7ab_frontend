"use client";

import { useListingFavorite } from "./FavoritesProvider";
import { Button } from "@/components/ui/Button";

type FavoriteButtonProps = {
  listingId: string;
  listingTitle: string;
  initialFavorite?: boolean;
};

export function FavoriteButton({ listingId, listingTitle, initialFavorite = false }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useListingFavorite(listingId, initialFavorite);

  return (
    <Button
      aria-label={`Favori · ${listingTitle}`}
      aria-pressed={isFavorite}
      variant={isFavorite ? "primary" : "secondary"}
      onClick={toggleFavorite}
    >
      <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
      <span className="ml-2">{isFavorite ? "Dans les favoris" : "Favori"}</span>
    </Button>
  );
}

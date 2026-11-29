"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useListingFavorite } from "./FavoritesProvider";
import { Button } from "@/components/ui/Button";
import { sessionLink } from "@/features/auth/destination";

type FavoriteButtonProps = {
  listingId: string;
  listingTitle: string;
  initialFavorite?: boolean;
};

export function FavoriteButton({ listingId, listingTitle, initialFavorite = false }: FavoriteButtonProps) {
  const local = useListingFavorite(listingId, initialFavorite);
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const demo = /^\d+$/.test(listingId);
  const isFavorite = demo ? local.isFavorite : initialFavorite;

  function toggle() {
    if (demo) { local.toggleFavorite(); return; }
    setError("");
    startTransition(async () => {
      try {
        const result = await fetch("/api/favorites/" + listingId, { method: isFavorite ? "DELETE" : "PUT" });
        if (result.status === 401) {
          router.push(sessionLink("/login", pathname + window.location.search));
          return;
        }
        if (!result.ok) {
          setError(result.status === 404 ? "Cette annonce est indisponible." : "Le favori n’a pas pu être mis à jour. Réessayez.");
          return;
        }
        router.refresh();
      } catch {
        setError("Le favori n’a pas pu être mis à jour. Réessayez.");
      }
    });
  }

  return <div className="space-y-1">
    <Button aria-label={`Favori · ${listingTitle}`} aria-pressed={isFavorite} aria-busy={pending} disabled={pending}
      variant={isFavorite ? "primary" : "secondary"} onClick={toggle}>
      <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
      <span className="ml-2">{isFavorite ? "Dans les favoris" : "Favori"}</span>
    </Button>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </div>;
}

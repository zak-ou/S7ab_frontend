"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Favorites = {
  selected: ReadonlyMap<string, boolean>;
  toggle: (listingId: string, initialFavorite: boolean) => void;
};

const FavoritesContext = createContext<Favorites | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<ReadonlyMap<string, boolean>>(() => new Map());

  function toggle(listingId: string, initialFavorite: boolean) {
    setSelected((previous) => {
      const next = new Map(previous);
      next.set(listingId, !(previous.get(listingId) ?? initialFavorite));
      return next;
    });
  }

  return <FavoritesContext.Provider value={{ selected, toggle }}>{children}</FavoritesContext.Provider>;
}

export function useListingFavorite(listingId: string, initialFavorite: boolean) {
  const favorites = useContext(FavoritesContext);
  if (!favorites) throw new Error("FavoriteButton requires a FavoritesProvider.");

  return {
    isFavorite: favorites.selected.get(listingId) ?? initialFavorite,
    toggleFavorite: () => favorites.toggle(listingId, initialFavorite),
  };
}

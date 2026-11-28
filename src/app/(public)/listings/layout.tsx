import type { ReactNode } from "react";
import { FavoritesProvider } from "@/features/favorites/components/FavoritesProvider";

export default function ListingsLayout({ children }: { children: ReactNode }) {
  return <FavoritesProvider>{children}</FavoritesProvider>;
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { listingHref } from "../listing-url";
import Link from "next/link";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { listingIntentLabels } from "@/features/listings/types";
import { formatDirhams } from "@/lib/format";
import { ListingSearchForm } from "@/features/listings/components/ListingSearchForm";
import type { ListingFilters } from "../listing-filters";

export function ListingFilterPanel({ filters }: { filters: ListingFilters }) {
  const router = useRouter();
  const search = useSearchParams();
  const resetQuery = new URLSearchParams(search);
  for (const key of ["city", "minBudget", "maxBudget", "listingType", "type", "availableFrom"]) resetQuery.delete(key);
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const { city, minBudget, maxBudget, type } = filters;
  const active = [
    city && `Ville · ${city}`,
    minBudget !== undefined && `Minimum · ${formatDirhams(minBudget)}`,
    maxBudget !== undefined && `Maximum · ${formatDirhams(maxBudget)}`,
    type && listingIntentLabels[type],
    filters.availableFrom && `Disponible au ${filters.availableFrom}`,
  ].filter(Boolean);

  return (
    <section aria-label="Filtres des annonces" className="mb-8">
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="outline" disabled={pending} aria-busy={pending} aria-haspopup="dialog" onClick={() => setOpen(true)}>{pending ? "Recherche…" : "Filtres"}</Button>
        <p role="status" className="break-all text-sm text-stone-700">
          {active.length ? `Filtres actifs : ${active.join(" • ")}` : "Aucun filtre actif."}
        </p>
        {active.length > 0 && (
          <Link href={listingHref("/listings", resetQuery)} className="text-sm font-semibold text-emerald-900 underline">
            Réinitialiser les filtres
          </Link>
        )}
      </div>
      <Modal open={open} title="Filtrer les annonces" onClose={() => setOpen(false)}>
        {open && (
          <ListingSearchForm
            initial={{ city, minBudget: minBudget?.toString() ?? "", maxBudget: maxBudget?.toString() ?? "",
              availableFrom: filters.availableFrom ?? "", listingType: type ?? "" }}
            onApply={(values) => {
              const next = new URLSearchParams(resetQuery);
              for (const [key, value] of Object.entries(values)) {
                if (value) next.set(key, value);
              }
              startTransition(() => router.push(listingHref("/listings", next), { scroll: false }));
              setOpen(false);
            }}
          />
        )}
      </Modal>
    </section>
  );
}

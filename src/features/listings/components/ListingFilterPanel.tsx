"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { listingHref } from "@/features/search/listing-url";
import { emptyFilters, pageSizes, sortLabels, updateSearch, type ListingSearch } from "../search-query";
import { genderLabels, listingIntentLabels } from "../types";
import { ListingSearchForm } from "./ListingSearchForm";

export function ListingFilterPanel({ search, invalid }: { search: ListingSearch; invalid: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const query = useSearchParams();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const f = search.filters;
  const active = [
    f.city && `Ville · ${f.city}`, f.neighborhood && `Quartier · ${f.neighborhood}`,
    f.minBudget && `Dès ${f.minBudget} DH`, f.maxBudget && `Jusqu’à ${f.maxBudget} DH`,
    f.listingType && listingIntentLabels[f.listingType], f.availableFrom && `Entrée le ${f.availableFrom}`,
    f.genderPreference && genderLabels[f.genderPreference],
    f.petsAllowed && (f.petsAllowed === "true" ? "Animaux acceptés" : "Animaux refusés"),
  ].filter(Boolean);

  function navigate(change: Partial<ListingSearch>) {
    const next = updateSearch(new URLSearchParams(query), change);
    if (next.toString() !== query.toString()) {
      startTransition(() => router.push(listingHref(pathname, next), { scroll: false }));
    }
  }
  return <section aria-label="Critères de recherche" className="my-6 space-y-4 rounded-panel border border-border bg-white p-4 sm:p-6">
    <div className="flex flex-wrap items-end gap-4">
      <Button variant="outline" aria-haspopup="dialog" disabled={pending} onClick={() => setOpen(true)}>Filtres</Button>
      <Select label="Trier par" value={search.sort} disabled={pending} onChange={e => {
        const sort = e.target.value;
        if (Object.hasOwn(sortLabels, sort)) navigate({ sort: sort as ListingSearch["sort"] });
      }}>{Object.entries(sortLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</Select>
      <Select label="Annonces par page" value={search.size} disabled={pending} onChange={e => navigate({ size: Number(e.target.value) })}>
        {pageSizes.map(size => <option key={size}>{size}</option>)}
      </Select>
      {(active.length > 0 || invalid) && <Button variant="ghost" disabled={pending} onClick={() => navigate({ filters: emptyFilters })}>Réinitialiser les filtres</Button>}
    </div>
    <p role="status" className="break-words text-sm">{pending ? "Recherche en cours…" :
      invalid ? "Corrigez ou réinitialisez les filtres." : active.length ? active.join(" • ") : "Aucun filtre actif."}</p>
    <Modal open={open} title="Filtrer les annonces" onClose={() => setOpen(false)}>
      {open && <ListingSearchForm initial={f} onApply={filters => {
        setOpen(false);
        if (invalid || Object.entries(filters).some(([k, v]) => f[k as keyof typeof f] !== v)) navigate({ filters });
      }} />}
    </Modal>
  </section>;
}

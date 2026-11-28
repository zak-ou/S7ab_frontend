import Link from "next/link";
import { listingHref } from "@/features/search/listing-url";
import { updateSearch } from "../search-query";
import type { ListingPage } from "../services/search-listings";

export function ListingPagination({ result, query }: { result: ListingPage; query: string }) {
  const { number, totalPages } = result;
  if (!totalPages) return null;
  const href = (page: number) => listingHref("/listings", updateSearch(new URLSearchParams(query), { page }));
  const pages = [...new Set([0, number - 1, number, number + 1, totalPages - 1])]
    .filter(page => page >= 0 && page < totalPages).sort((a, b) => a - b);
  const link = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-control px-2 text-primary underline";
  return <nav aria-label="Pagination des annonces" className="mt-8 flex flex-wrap items-center justify-center gap-2">
    <span className="w-full text-center text-sm">Page {number + 1} sur {totalPages}</span>
    {number > 0 && <Link className={link} href={href(number - 1)}>Précédent</Link>}
    {pages.map(page => page === number
      ? <span className="rounded-control bg-primary px-4 py-2 text-white" aria-current="page" key={page}>{page + 1}</span>
      : <Link className={link} key={page} aria-label={`Page ${page + 1}`} href={href(page)}>{page + 1}</Link>)}
    {number + 1 < totalPages && <Link className={link} href={href(number + 1)}>Suivant</Link>}
  </nav>;
}

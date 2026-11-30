import { SearchForm } from "./SearchForm";

export function SearchSection() {
  return <section id="recherche" aria-labelledby="home-search-title" className="border-t border-border bg-muted/45 p-5 sm:p-7">
    <h2 id="home-search-title" className="mb-4 text-xl font-semibold">Commencez votre recherche</h2>
    <SearchForm />
  </section>;
}

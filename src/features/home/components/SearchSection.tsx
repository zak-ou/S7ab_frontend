import { SearchForm } from "./SearchForm";

export function SearchSection() {
  return <section id="recherche" aria-labelledby="home-search-title" className="relative z-10 -mt-5 mx-3 rounded-panel border border-border bg-white p-4 shadow-panel sm:mx-8 sm:p-6 lg:mx-12">
    <h2 id="home-search-title" className="mb-4 text-xl font-semibold">Commencez votre recherche</h2>
    <SearchForm />
  </section>;
}

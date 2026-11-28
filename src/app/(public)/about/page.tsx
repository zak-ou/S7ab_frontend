import Link from "next/link";

export default function Page() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Comment ça marche</h1>
      <p>S7hab.ma accompagne les étudiants, stagiaires et jeunes actifs dans leur recherche de colocation au Maroc.</p>
      <ol className="list-decimal space-y-2 pl-5"><li>Explorez les annonces.</li><li>Filtrez par ville et par budget.</li><li>Consultez les détails et ajoutez vos favoris.</li></ol>
      <Link className="inline-block text-emerald-900 underline" href="/dashboard">Découvrir l’espace membre en préparation</Link>
    </section>
  );
}

import Link from "next/link";

export default function Page() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Tableau de bord</h1>
      <p>Cette section de l’espace membre est en préparation.</p>
      <Link className="inline-block text-emerald-900 underline" href="/my-listings">Voir mes annonces</Link>
    </section>
  );
}

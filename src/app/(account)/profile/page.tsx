import Link from "next/link";

export default function Page() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Profil</h1>
      <p>Aperçu local de la navigation des profils.</p>
      <Link className="inline-block text-emerald-900 underline" href="/users/demo">Voir le profil de démonstration</Link>
    </section>
  );
}

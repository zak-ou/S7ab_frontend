import Link from "next/link";
import { notFound } from "next/navigation";

export default async function Page({ params }: PageProps<"/users/[id]">) {
  const { id } = await params;
  if (id !== "demo") notFound();

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Profil de démonstration</h1>
      <Link className="text-emerald-900 underline" href="/listings">Voir les annonces</Link>
    </section>
  );
}

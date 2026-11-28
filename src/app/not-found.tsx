import Link from "next/link";
import { PublicLayout } from "@/components/layout/PublicLayout";

export default function NotFound() {
  return (
    <PublicLayout>
      <h1 className="text-4xl font-bold tracking-tight">Page introuvable</h1>
      <p className="mt-4 text-lg text-stone-700">La page demandée est introuvable.</p>
      <Link href="/" className="mt-6 inline-block font-medium text-emerald-800 underline">
        Retour à l’accueil
      </Link>
    </PublicLayout>
  );
}

import Link from "next/link";

export default function ForgotPasswordPage() {
  return <section className="space-y-4"><h1 className="text-3xl font-bold">Mot de passe oublié</h1>
    <p>La récupération par e-mail sera disponible à l’ouverture des comptes.</p>
    <Link className="text-emerald-900 underline" href="/login">Retour à la connexion</Link></section>;
}

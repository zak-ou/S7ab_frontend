import { LoginForm } from "@/features/auth/components/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-bold tracking-tight">Connexion</h1>
      <LoginForm />
      <Link href="/forgot-password" className="mr-6 text-emerald-900 underline">Mot de passe oublié</Link>
      <Link href="/register" className="mt-6 inline-block font-medium text-emerald-800 underline">
        Créer un compte
      </Link>
    </div>
  );
}

import { RegisterForm } from "@/features/auth/components/RegisterForm";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-bold tracking-tight">Inscription</h1>
      <RegisterForm />
      <Link href="/login" className="mt-6 inline-block font-medium text-emerald-800 underline">
        Accéder à la connexion
      </Link>
    </div>
  );
}

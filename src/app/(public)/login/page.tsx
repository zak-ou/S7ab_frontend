import { safeDestination, sessionLink } from "@/features/auth/destination";
import { z } from "zod";
import { redirect } from "next/navigation";
import { LoginForm } from "@/features/auth/components/LoginForm";
import Link from "next/link";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const query = await searchParams;
  const contact = z.uuid().safeParse(query.contact).data;
  const legacy = contact ? "/listings/" + contact : query.next === "publish" ? "/my-listings/new" :
    query.next === "messages" ? "/messages" : query.next === "profile" ? "/profile" : query.next === "verification" ? "/profile/verification" :
    query.next === "moderation" ? "/admin/verifications" : query.next === "experiences" ? "/experiences" :
    query.next === "reviews" ? "/admin/reviews" : query.next === "expenses" ? "/expenses" : "/my-listings";
  const destination = safeDestination(query.returnTo) ?? legacy;
  if ("email" in query || "password" in query) redirect(sessionLink("/login", destination));
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-bold tracking-tight">Connexion</h1>
      <LoginForm destination={destination} />
      <Link href="/forgot-password" className="mr-6 text-emerald-900 underline">Mot de passe oublié</Link>
      <Link href="/register" className="mt-6 inline-block font-medium text-emerald-800 underline">
        Créer un compte
      </Link>
    </div>
  );
}

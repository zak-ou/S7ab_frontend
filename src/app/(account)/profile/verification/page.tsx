import Link from "next/link";
import { redirect } from "next/navigation";
import { BackendError } from "@/lib/backend";
import { UploadForm } from "@/features/verification/components/VerificationForms";
import { VerificationList } from "@/features/verification/components/VerificationList";
import { verificationQueue } from "@/features/verification/server";

export default async function Page({ searchParams }: PageProps<"/profile/verification">) {
  const data = await verificationQueue(false, (await searchParams).page).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login?next=verification");
    throw error;
  });
  if (data.page && data.page >= data.result.totalPages) redirect("/profile/verification");
  return <section className="max-w-2xl space-y-6">
    <Link className="underline" href="/profile">Retour au profil</Link>
    <h1 className="text-3xl font-bold">Vérification de profil</h1>
    <p>Un administrateur examine votre justificatif. Votre profil public affiche uniquement le badge après approbation.</p>
    <UploadForm />
    <h2 className="text-xl font-semibold">Historique des demandes</h2>
    <VerificationList {...data} />
  </section>;
}

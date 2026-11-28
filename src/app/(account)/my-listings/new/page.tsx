import { redirect } from "next/navigation";
import { sessionToken } from "@/lib/backend";
import { PublicationForm } from "@/features/listings/components/PublicationForm";

export default async function NewListingPage() {
  if (!await sessionToken()) redirect("/login?next=publish");
  return <section className="space-y-5"><h1 className="text-3xl font-bold">Publier une annonce</h1>
    <p>Présentez votre projet de colocation. Vous pourrez le relire avant de le publier.</p>
    <PublicationForm />
  </section>;
}

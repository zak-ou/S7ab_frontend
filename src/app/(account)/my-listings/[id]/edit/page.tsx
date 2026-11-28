import { notFound, redirect } from "next/navigation";
import { BackendError, sessionToken } from "@/lib/backend";
import { catalog } from "@/features/listings/services/catalog";
import { PublicationForm } from "@/features/listings/components/PublicationForm";

export default async function EditPage({ params }: PageProps<"/my-listings/[id]/edit">) {
  if (!await sessionToken()) redirect("/login");
  const { id } = await params;
  const owned = await catalog(true).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login");
    throw error;
  });
  const listing = owned.find(item => item.id === id && item.status !== "CLOSED");
  if (!listing) notFound();
  return <section className="space-y-5"><h1 className="text-3xl font-bold">Modifier l’annonce</h1>
    <p>{listing.status === "ACTIVE" ? "Confirmez les modifications après relecture." : "Confirmer l’aperçu rendra votre annonce publique."}</p>
    <PublicationForm id={id} initial={{ title: listing.title, description: listing.description, listingType: listing.listingType,
      city: listing.city, neighborhood: listing.neighborhood ?? "", availableFrom: listing.availableFrom,
      monthlyBudget: String(listing.monthlyBudget) }} />
  </section>;
}

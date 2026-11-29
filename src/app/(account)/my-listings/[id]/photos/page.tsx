import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { BackendError } from "@/lib/backend";
import { sessionLink } from "@/features/auth/destination";
import { catalog } from "@/features/listings/services/catalog";
import { PhotoManager } from "@/features/listings/components/PhotoManager";

export default async function Page({ params }: PageProps<"/my-listings/[id]/photos">) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const items = await catalog(true).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect(sessionLink("/login", "/my-listings/" + id + "/photos"));
    throw error;
  });
  const listing = items.find(item => item.id === id);
  if (!listing) notFound();
  return <section className="space-y-5">
    <Link href="/my-listings" className="text-primary underline">Retour à mes annonces</Link>
    <h1 className="break-words text-3xl font-bold">{listing.title}</h1>
    <PhotoManager id={id} initial={listing.images} />
  </section>;
}

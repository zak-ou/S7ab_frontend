import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { api, BackendError } from "@/lib/backend";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { profileTypes, type PublicProfile } from "@/features/users/profile-data";

export default async function Page({ params }: PageProps<"/users/[id]">) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const response = await api("/users/" + id + "/profile").catch(error => {
    if (error instanceof BackendError && error.status === 404) notFound();
    throw error;
  });
  const { firstName, city, bio, profileType }: PublicProfile = await response.json();
  return <section className="max-w-2xl space-y-4">
    <Link className="text-primary underline" href="/listings">Voir les annonces</Link>
    <Card className="space-y-4 p-6">
      <h1 className="break-words text-3xl font-bold">{firstName}</h1>
      <div className="flex flex-wrap items-center gap-3"><Badge>{profileTypes[profileType]}</Badge><p>{city}</p></div>
      {bio && <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{bio}</p>}
    </Card>
  </section>;
}

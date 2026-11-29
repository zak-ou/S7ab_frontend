import Link from "next/link";
import { redirect } from "next/navigation";
import { BackendError, memberApi } from "@/lib/backend";
import { EmptyState } from "@/components/ui/EmptyState";
import type { MessagePage, Thread } from "@/features/messaging/api-types";

export default async function Page({ searchParams }: PageProps<"/messages">) {
  const raw = (await searchParams).page;
  const page = typeof raw === "string" && /^\d{1,6}$/.test(raw) ? Number(raw) : 0;
  const response = await memberApi("/conversations?page=" + page).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login?next=messages");
    throw error;
  });
  const result: MessagePage<Thread> = await response.json();
  if (page && page >= result.totalPages) redirect("/messages");
  return <section className="space-y-5">
    <h1 className="text-3xl font-bold">Mes messages</h1>
    <Link className="text-primary underline" href="/experiences">Mes colocations</Link>
    {!result.items.length && <EmptyState title="Aucune conversation pour le moment" description="Contactez un propriétaire depuis une annonce pour commencer." action={<Link className="underline" href="/listings">Explorer les annonces</Link>} />}
    <ul className="space-y-3">{result.items.map(thread => <li key={thread.id}>
      <Link href={"/messages/" + thread.id} className="block space-y-1 break-words rounded-panel border border-border bg-white p-4 hover:border-primary">
        <p className="font-semibold">{thread.otherParticipant.firstName} · {thread.listing.title}</p>
        <p>{thread.lastMessage?.deleted ? "Message supprimé" : thread.lastMessage?.preview ?? "Aucun message envoyé"}</p>
        {thread.unreadCount > 0 && <p className="font-medium text-primary">Non lus · {thread.unreadCount}</p>}
      </Link>
    </li>)}</ul>
    <nav aria-label="Pages de la boîte de réception" className="flex gap-5">
      {page > 0 && <Link className="underline" href={"/messages?page=" + (page - 1)}>Précédente</Link>}
      {page + 1 < result.totalPages && <Link className="underline" href={"/messages?page=" + (page + 1)}>Suivante</Link>}
    </nav>
  </section>;
}

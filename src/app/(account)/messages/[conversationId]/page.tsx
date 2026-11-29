import { InvitationForm } from "@/features/reviews/components/ExperienceForms";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { BackendError, memberApi } from "@/lib/backend";
import { MessageComposer, ReadReceipt } from "@/features/messaging/components/MessageForms";
import type { Message, MessagePage, Thread } from "@/features/messaging/api-types";

export default async function Page({ params, searchParams }: PageProps<"/messages/[conversationId]">) {
  const { conversationId: id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const raw = (await searchParams).page;
  const page = typeof raw === "string" && /^\d{1,6}$/.test(raw) ? Number(raw) : 0;
  const path = "/conversations/" + id;
  const href = "/messages/" + id;
  const [details, messages] = await Promise.all([memberApi(path), memberApi(path + "/messages?page=" + page)]).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login?next=messages");
    if (error instanceof BackendError && [403, 404].includes(error.status)) notFound();
    throw error;
  });
  const thread: Thread = await details.json();
  const history: MessagePage<Message> = await messages.json();
  if (page && page >= history.totalPages) redirect(href);
  return <section className="max-w-3xl space-y-5">
    <Link className="text-primary underline" href="/messages">Retour aux messages</Link>
    <h1 className="break-words text-3xl font-bold">Conversation avec {thread.otherParticipant.firstName}</h1>
    {thread.listing.visible ? <Link className="underline" href={"/listings/" + thread.listing.id}>{thread.listing.title}</Link> : <p>{thread.listing.title} · Annonce indisponible</p>}
    <Link className="block text-primary underline" href={"/users/" + thread.otherParticipant.id}>Voir le profil de {thread.otherParticipant.firstName}</Link>
    {!page && thread.unreadCount > 0 && <ReadReceipt id={id} />}
    {!history.items.length && <p>Envoyez un premier message pour commencer la conversation.</p>}
    <ol className="space-y-3">{history.items.toReversed().map(message => {
      const incoming = message.senderId === thread.otherParticipant.id;
      return <li key={message.id} className={`max-w-[90%] rounded-panel border border-border p-4 ${incoming ? "bg-white" : "ml-auto bg-muted"}`}>
        <p className="text-sm font-semibold">{incoming ? thread.otherParticipant.firstName : "Vous"}</p>
        <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{message.deletedAt ? "Message supprimé" : message.content}</p>
        <time className="text-xs" dateTime={message.createdAt}>{new Intl.DateTimeFormat("fr-MA", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Casablanca" }).format(new Date(message.createdAt))}</time>
      </li>;
    })}</ol>
    <nav aria-label="Pages de l’historique" className="flex flex-wrap gap-5">
      {page + 1 < history.totalPages && <Link className="underline" href={href + "?page=" + (page + 1)}>Messages plus anciens</Link>}
      {page > 0 && <Link className="underline" href={href + "?page=" + (page - 1)}>Messages plus récents</Link>}
    </nav>
    {page === 0 && <MessageComposer id={id} />}
    <InvitationForm participant={thread.otherParticipant.id} />
  </section>;
}

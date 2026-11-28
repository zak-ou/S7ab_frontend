import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/format";
import type { Conversation } from "../types";

export function ConversationCard({ conversation }: { conversation: Conversation }) {
  const { participant, lastMessage, unreadCount, listing } = conversation;
  return <Card className="space-y-3 p-5">
    <div className="flex flex-wrap items-center gap-3">
      <Avatar name={participant.fullName} src={participant.avatarUrl} />
      <h3 className="font-semibold">{participant.fullName}</h3>
      {unreadCount > 0 && <Badge variant="info">{unreadCount} non lu{unreadCount > 1 ? "s" : ""}</Badge>}
    </div>
    <p>{lastMessage?.text ?? "Aucun message pour le moment."}</p>
    {lastMessage && <time className="block text-sm" dateTime={lastMessage.sentAt}>{formatDate(new Date(lastMessage.sentAt))}</time>}
    {listing && <p className="text-sm text-stone-700">Annonce · {listing.title}</p>}
  </Card>;
}

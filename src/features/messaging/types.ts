import type { PublicIdentity } from "@/features/users/types";
import type { Listing } from "@/features/listings/types";

export interface Conversation {
  id: string;
  participant: PublicIdentity;
  lastMessage?: { text: string; sentAt: string };
  unreadCount: number;
  listing?: Pick<Listing, "id" | "title">;
}

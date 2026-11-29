export interface MessagePage<T> { items: T[]; totalPages: number }
export interface Thread {
  id: string;
  listing: { id: string; title: string; visible: boolean };
  otherParticipant: { id: string; firstName: string };
  lastMessage: { preview: string | null; deleted: boolean } | null;
  unreadCount: number;
}
export interface Message {
  id: string;
  senderId: string;
  content: string | null;
  createdAt: string;
  deletedAt: string | null;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  targetUrl: string | null;
  createdAt: string;
}
export type Filter = "all" | "unread" | "read";
export interface InboxPage { items: Notification[]; hasNext: boolean }
export const pageSize = 10;

export function filterNotifications(items: Notification[], filter: Filter) {
  return filter === "all" ? items : items.filter(item => item.read === (filter === "read"));
}

export function badgeCount(count: number) {
  return count <= 0 ? "" : count > 99 ? "99+" : String(count);
}

export function notificationTarget(value: string | null) {
  if (!value) return undefined;
  const id = "[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}";
  const detail = new RegExp(`^/(?:messages|listings|users|expenses)/${id}$`, "i");
  if (value === "/profile/verification" || value === "/settings" || detail.test(value)) return value;
}

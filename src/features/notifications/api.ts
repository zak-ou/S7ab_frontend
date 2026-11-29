import type { Filter, InboxPage } from "./model";

const base = "/api/notifications";
export class NotificationError extends Error {
  constructor(readonly status: number) {
    super(status === 401 ? "Votre session doit être renouvelée." : "Impossible de charger ou de mettre à jour les notifications.");
  }
}

async function request(path: string, method = "GET") {
  const response = await fetch(base + path, { method, cache: "no-store" });
  if (!response.ok) throw new NotificationError(response.status);
  return response;
}

export async function getUnread(): Promise<{ count: number }> {
  return (await request("/unread-count")).json();
}

export async function getPage(filter: Filter, page: number): Promise<InboxPage> {
  return (await request(`?filter=${filter}&page=${page}`)).json();
}

export type Mutation = { kind: "read" | "delete"; id: string } | { kind: "read-all" };
export async function updateNotification(action: Mutation) {
  if (action.kind === "read-all") await request("/read-all", "PATCH");
  else if (action.kind === "read") await request("/" + action.id + "/read", "PATCH");
  else await request("/" + action.id, "DELETE");
}

import "server-only";

import { notFound, redirect } from "next/navigation";
import { api, BackendError, memberApi, sessionToken } from "@/lib/backend";
import type { PageData, Member, MemberOption } from "./model";

export async function ledger<T>(path: string): Promise<T> {
  try { return await (await memberApi(path)).json(); }
  catch (error) {
    if (error instanceof BackendError && error.status === 401) redirect("/login?next=expenses");
    if (error instanceof BackendError && [403, 404].includes(error.status)) notFound();
    throw error;
  }
}

export async function ledgerAll<T>(path: string): Promise<T[]> {
  const items: T[] = [];
  for (let index = 0; ; index++) {
    const result = await ledger<PageData<T>>(path + "?size=100&page=" + index);
    items.push(...result.items);
    if (index + 1 >= result.totalPages) return items;
  }
}

export async function ledgerMembers(members: Member[]): Promise<{ me: string; roster: MemberOption[] }> {
  // The backend has validated the session through the ledger requests. This subject personalizes the UI.
  const token = await sessionToken();
  const { sub: me }: { sub: string } = JSON.parse(Buffer.from(token!.split(".")[1], "base64url").toString());
  const roster = await Promise.all(members.map(async member => {
    let label = member.userId;
    if (member.userId === me) label = "Vous";
    else {
      try {
        const profile: { firstName: string } = await (await api("/users/" + member.userId + "/profile")).json();
        label = profile.firstName + " · " + member.userId.slice(0, 8);
      } catch { /* Accounts without a public profile are identified by their UUID. */ }
    }
    return { ...member, label };
  }));
  return { me, roster };
}

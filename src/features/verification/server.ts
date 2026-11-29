import "server-only";
import { api, memberApi } from "@/lib/backend";
import type { VerificationPage } from "./model";

export async function verificationQueue(admin: boolean, raw: unknown) {
  const page = typeof raw === "string" && /^\d{1,6}$/.test(raw) ? Number(raw) : 0;
  const path = admin ? "/admin/verifications?status=PENDING&page=" : "/verifications/me?page=";
  const result: VerificationPage = await (await memberApi(path + page)).json();
  return { page, result };
}

export async function hasVerifiedDocument(id: string): Promise<boolean> {
  try {
    const data: { verified: boolean } = await (await api("/users/" + id + "/verification-status")).json();
    return data.verified === true;
  } catch {
    return false;
  }
}

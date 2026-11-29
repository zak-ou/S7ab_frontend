import "server-only";
import { cookies } from "next/headers";
import { apiBaseUrl } from "./api-config";

import { accessCookie } from "@/features/auth/cookie-names";
export async function sessionToken() {
  return (await cookies()).get(accessCookie)?.value;
}

export class BackendError extends Error {
  constructor(readonly status: number) { super(`API S7hab HTTP ${status}`); }
}

export async function api(path: string, init: RequestInit = {}) {
  if (!apiBaseUrl) throw new BackendError(503);
  const response = await fetch(apiBaseUrl + path, {
    ...init, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new BackendError(response.status);
  return response;
}

export async function memberApi(path: string, method = "GET", body?: unknown) {
  const token = await sessionToken();
  if (!token) throw new BackendError(401);
  return api(path, { method, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body) });
}

export function friendlyError(error: unknown) {
  if (error instanceof BackendError) {
    if (error.status === 401) return "Connexion requise ou expirée. Reconnectez-vous.";
    if (error.status === 404 || error.status === 403) return "Cette annonce est inaccessible.";
    if (error.status === 400) return "Les données ont été refusées. Vérifiez les champs.";
    if (error.status === 409) return "Le statut de cette annonce a changé. Rechargez la page.";
    if (error.status === 429) return "Trop de tentatives. Réessayez plus tard.";
  }
  return "Le service est indisponible. Réessayez dans un instant.";
}

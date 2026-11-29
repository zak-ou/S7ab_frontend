import "server-only";
import { api, BackendError } from "@/lib/backend";
import { accessCookie, refreshCookie } from "./cookie-names";

const springRefresh = "__Host-s7hab-refresh";
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production" && process.env.S7HAB_LOCAL_HTTP !== "1",
  sameSite: "strict" as const,
  path: "/",
};

export async function authPost(endpoint: "login" | "refresh" | "logout", body?: object, refresh?: string) {
  const csrf = await api("/auth/csrf");
  const { headerName, token }: { headerName: string; token: string } = await csrf.json();
  const cookie = csrf.headers.getSetCookie().map(line => line.split(";")[0]).find(value => value.startsWith("__Host-s7hab-csrf="));
  if (!cookie || !token) throw new BackendError(503);
  return api("/auth/" + endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: refresh ? cookie + "; " + springRefresh + "=" + refresh : cookie, [headerName]: token },
    body: body ? JSON.stringify(body) : undefined,
  });
}

export async function sessionCookies(response: Response) {
  const access: { accessToken: string; expiresIn: number } = await response.json();
  const header = response.headers.getSetCookie().find(line => line.startsWith(springRefresh + "="));
  const refresh = header?.split(";", 1)[0].slice(springRefresh.length + 1);
  const lifetime = Number(header?.match(/;\s*Max-Age=(\d+)/i)?.[1]);
  if (!refresh || !Number.isSafeInteger(lifetime) || lifetime <= 0 ||
      !access.accessToken || !Number.isSafeInteger(access.expiresIn) || access.expiresIn <= 0) throw new BackendError(503);
  return [
    { ...cookieOptions, name: accessCookie, value: access.accessToken, maxAge: Math.max(1, access.expiresIn - 5) },
    { ...cookieOptions, name: refreshCookie, value: refresh, maxAge: lifetime },
  ];
}

type Rotation = ReturnType<typeof sessionCookies>;
const inFlight = new Map<string, Rotation>();

export function rotateSession(token: string): Rotation {
  const pending = inFlight.get(token);
  if (pending) return pending;
  const next = authPost("refresh", undefined, token).then(sessionCookies).finally(() => inFlight.delete(token));
  inFlight.set(token, next);
  return next;
}

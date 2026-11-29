import { NextResponse, type NextRequest } from "next/server";
import { api, BackendError, sessionToken } from "@/lib/backend";
import { accessCookie, refreshCookie } from "@/features/auth/cookie-names";
import { rotateSession } from "@/features/auth/session";

const headers = { "Cache-Control": "private, no-store" };

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || (origin !== "http://" + host && origin !== "https://" + host)) {
    return new Response(null, { status: 403, headers });
  }
  let rotated: Awaited<ReturnType<typeof rotateSession>> | undefined;
  const issue = (token: string) => api("/notifications/socket-ticket", { method: "POST",
    headers: { Authorization: "Bearer " + token } });
  try {
    const current = await sessionToken();
    const response = await (current ? issue(current).catch(error => {
      if (error instanceof BackendError && error.status === 401) return undefined;
      throw error;
    }) : undefined);
    const refresh = request.cookies.get(refreshCookie)?.value;
    if (!response && !refresh) return new Response(null, { status: 401, headers });
    if (!response && refresh) rotated = await rotateSession(refresh);
    const result = response ?? await issue(rotated!.find(cookie => cookie.name === accessCookie)!.value);
    const ticket = await result.json();
    const output = NextResponse.json({ ...ticket, socketUrl: process.env.NOTIFICATION_SOCKET_URL ?? "/ws/notifications" }, { headers });
    rotated?.forEach(cookie => output.cookies.set(cookie));
    return output;
  } catch (error) {
    const status = error instanceof BackendError && [400, 401, 403].includes(error.status) ? 401 : 502;
    const output = new NextResponse(null, { status, headers });
    rotated?.forEach(cookie => output.cookies.set(cookie));
    return output;
  }
}

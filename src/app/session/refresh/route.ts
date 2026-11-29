import { NextResponse, type NextRequest } from "next/server";
import { BackendError } from "@/lib/backend";
import { accessCookie, refreshCookie } from "@/features/auth/cookie-names";
import { safeDestination, sessionLink } from "@/features/auth/destination";
import { authPost, sessionCookies } from "@/features/auth/session";

type Rotation = ReturnType<typeof sessionCookies>;
const inFlight = new Map<string, Rotation>();

function rotate(token: string): Rotation {
  const pending = inFlight.get(token);
  if (pending) return pending;
  const next = authPost("refresh", undefined, token).then(sessionCookies).finally(() => inFlight.delete(token));
  inFlight.set(token, next);
  return next;
}

export async function GET(request: NextRequest) {
  const destination = safeDestination(request.nextUrl.searchParams.get("returnTo")) ?? "/my-listings";
  const login = sessionLink("/login", destination);
  function redirect(path: string) {
    return new NextResponse(null, { status: 307, headers: { Location: path, "Cache-Control": "private, no-store" } });
  }
  if (request.headers.get("sec-fetch-site") === "cross-site") return redirect(login);
  if (request.cookies.has(accessCookie)) return redirect(destination);
  const token = request.cookies.get(refreshCookie)?.value;
  if (!token) return redirect(login);

  try {
    const cookies = await rotate(token);
    const response = redirect(destination);
    cookies.forEach(cookie => response.cookies.set(cookie));
    return response;
  } catch (error) {
    if (error instanceof BackendError && [400, 401, 403].includes(error.status)) return redirect(login);
    return new NextResponse("Le renouvellement de la session est momentanément indisponible. Réessayez dans un instant.", {
      status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
}

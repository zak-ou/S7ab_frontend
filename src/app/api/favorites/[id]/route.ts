import { z } from "zod";
import { BackendError, memberApi } from "@/lib/backend";
import { favoritesPath } from "@/features/favorites/server";

async function change(request: Request, { params }: RouteContext<"/api/favorites/[id]">) {
  // The browser sends Origin for these mutations. Reject cross-origin and missing origins.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const allowed = origin && host && (origin === "http://" + host || origin === "https://" + host);
  if (!allowed) return new Response(null, { status: 403 });
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) return new Response(null, { status: 404 });
  try {
    await memberApi(favoritesPath + "/" + id, request.method);
    return new Response(null, { status: 204 });
  } catch (error) {
    const status = error instanceof BackendError && [401, 403, 404].includes(error.status) ? error.status : 502;
    return new Response(null, { status });
  }
}
export const PUT = change;
export const DELETE = change;

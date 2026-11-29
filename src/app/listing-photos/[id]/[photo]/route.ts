import { z } from "zod";
import { api, BackendError, memberApi, sessionToken } from "@/lib/backend";

const uuid = z.uuid();
const privateHeaders = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };

export async function GET(_request: Request, { params }: RouteContext<"/listing-photos/[id]/[photo]">) {
  const { id, photo } = await params;
  if (!uuid.safeParse(id).success || !uuid.safeParse(photo).success) return new Response(null, { status: 404, headers: privateHeaders });
  const path = "/listings/" + id + "/images/" + photo;
  try {
    const image = await api(path).catch(async error => {
      if (error instanceof BackendError && error.status === 404 && await sessionToken()) return memberApi(path);
      throw error;
    });
    const type = image.headers.get("Content-Type");
    if (type !== "image/png" && type !== "image/jpeg") return new Response(null, { status: 502, headers: privateHeaders });
    return new Response(image.body, { headers: { ...privateHeaders, "Content-Type": type } });
  } catch (error) {
    const status = error instanceof BackendError && [401, 403, 404].includes(error.status) ? 404 : 502;
    return new Response(null, { status, headers: privateHeaders });
  }
}

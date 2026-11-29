import { z } from "zod";
import { BackendError, memberApi } from "@/lib/backend";

export async function GET(_request: Request, { params }: RouteContext<"/admin/verifications/[id]/document">) {
  const { id } = await params;
  const privateHeaders = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (!z.uuid().safeParse(id).success) return new Response(null, { status: 404, headers: privateHeaders });
  try {
    const file = await memberApi("/admin/verifications/" + id + "/document");
    return new Response(file.body, { headers: {
      ...privateHeaders,
      "Content-Type": "application/octet-stream",
      "Content-Disposition": file.headers.get("Content-Disposition") ?? "attachment",
    } });
  } catch (error) {
    const status = error instanceof BackendError && [401, 403, 404].includes(error.status) ? 404 : 502;
    return new Response(null, { status, headers: privateHeaders });
  }
}

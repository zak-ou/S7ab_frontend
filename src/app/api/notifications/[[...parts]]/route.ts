import { z } from "zod";
import { BackendError, memberApi } from "@/lib/backend";
import { filterNotifications, pageSize, type Filter, type Notification } from "@/features/notifications/model";

const base = "/notifications";
const headers = { "Cache-Control": "private, no-store" };
type Context = RouteContext<"/api/notifications/[[...parts]]">;
type SpringPage = { items: Notification[]; totalPages: number };

function fail(error: unknown) {
  const status = error instanceof BackendError && [400, 401, 403, 404].includes(error.status) ? error.status : 502;
  return new Response(null, { status, headers });
}

async function springPage(page: number, size: number): Promise<SpringPage> {
  return (await memberApi(`${base}?page=${page}&size=${size}`)).json();
}

export async function GET(request: Request, context: Context) {
  const { parts = [] } = await context.params;
  try {
    if (parts.length === 1 && parts[0] === "unread-count") {
      return Response.json(await (await memberApi(base + "/unread-count")).json(), { headers });
    }
    if (parts.length) return new Response(null, { status: 404, headers });
    const query = new URL(request.url).searchParams;
    const raw = query.get("page") ?? "0";
    const filter = query.get("filter") ?? "all";
    if (!/^\d{1,6}$/.test(raw) || !["all", "unread", "read"].includes(filter)) {
      return new Response(null, { status: 400, headers });
    }
    const page = Number(raw);
    if (filter === "all") {
      const data = await springPage(page, pageSize);
      return Response.json({ items: data.items, hasNext: page + 1 < data.totalPages }, { headers });
    }

    // Spring exposes pagination without a read-state filter. Scan in batches and stop
    // when the requested filtered page and one lookahead row have been found.
    const items: Notification[] = [];
    let skip = page * pageSize;
    for (let offset = 0; !request.signal.aborted; offset++) {
      const source = await springPage(offset, 100);
      for (const item of filterNotifications(source.items, filter as Filter)) {
        if (skip > 0) { skip--; continue; }
        items.push(item);
        if (items.length > pageSize) return Response.json({ items: items.slice(0, pageSize), hasNext: true }, { headers });
      }
      if (offset + 1 >= source.totalPages) break;
    }
    return Response.json({ items, hasNext: false }, { headers });
  } catch (error) { return fail(error); }
}

async function mutate(request: Request, context: Context) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || (origin !== "http://" + host && origin !== "https://" + host)) {
    return new Response(null, { status: 403, headers });
  }
  const { parts = [] } = await context.params;
  const [id, command] = parts;
  const patch = request.method === "PATCH";
  const suffix = patch && parts.length === 1 && id === "read-all" ? "/read-all" :
    z.uuid().safeParse(id).success && ((patch && parts.length === 2 && command === "read") || (!patch && parts.length === 1))
      ? "/" + id + (patch ? "/read" : "") : undefined;
  if (!suffix) return new Response(null, { status: 404, headers });
  try {
    await memberApi(base + suffix, request.method);
    return new Response(null, { status: 204, headers });
  } catch (error) { return fail(error); }
}

export const PATCH = mutate;
export const DELETE = mutate;

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { notificationTarget, type Notification } from "../model";
import type { Mutation } from "../api";

const symbols: Record<string, string> = {
  MESSAGE_RECEIVED: "✉", VISIT_REQUEST: "⌂", VERIFICATION_APPROVED: "✓", VERIFICATION_REJECTED: "!",
  NEW_REVIEW: "★", NEW_EXPENSE: "＋", EXPENSE_SETTLEMENT: "↔", LISTING_FAVORITED: "♥",
};
const date = new Intl.DateTimeFormat("fr-MA", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Casablanca" });

export function NotificationItem({ item, busy, change, open }: {
  item: Notification; busy: boolean; change: (action: Mutation) => void; open: (item: Notification, target: string) => void;
}) {
  const target = notificationTarget(item.targetUrl);
  const instant = new Date(item.createdAt.endsWith("Z") ? item.createdAt : item.createdAt + "Z");
  return <Card className={`flex min-w-0 gap-3 p-4 ${item.read ? "" : "border-primary"}`}>
    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-control bg-muted font-semibold text-primary">{symbols[item.type] ?? "•"}</span>
    <div className="min-w-0 flex-1 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {target
          ? <button type="button" disabled={busy} className="break-words text-left font-semibold text-primary underline" onClick={() => open(item, target)}>{item.title}</button>
          : <p className="break-words font-semibold">{item.title}</p>}
        {!item.read && <Badge tone="accent">Non lue</Badge>}
      </div>
      <p className="break-words text-sm">{item.message}</p>
      {Number.isFinite(instant.getTime()) && <time className="text-xs text-stone-600" dateTime={instant.toISOString()}>{date.format(instant)}</time>}
      <div className="flex flex-wrap gap-1">
        {!item.read && <Button size="sm" variant="ghost" disabled={busy} onClick={() => change({ kind: "read", id: item.id })}>Marquer comme lue</Button>}
        <Button size="sm" variant="ghost" disabled={busy} onClick={() => change({ kind: "delete", id: item.id })}>Supprimer</Button>
      </div>
    </div>
  </Card>;
}
